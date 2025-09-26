import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Filter,
  Download,
  Upload,
  ChefHat,
  Image,
  Save,
  X,
  Eye,
  Copy,
  Star,
  Tag,
  AlertTriangle
} from 'lucide-react';
import { menuData, MenuItem } from '@/data/menuData';
import { useToast } from '@/hooks/use-toast';
import AdminLayout from '@/components/AdminLayout';

// Enhanced MenuItem interface for admin management
interface EnhancedMenuItem {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  category: string;
  available: boolean;
  tags: string[];
  spiceLevel: 'mild' | 'medium' | 'hot' | 'none';
  preparationTime: number;
  calories?: number;
  allergens: string[];
  sizes: { name: string; price: number }[];
  extras: { name: string; price: number }[];
  variants?: { size: string; price: number }[];
}

interface MenuFormData {
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  available: boolean;
  tags: string[];
  spiceLevel: 'mild' | 'medium' | 'hot' | 'none';
  preparationTime: number;
  calories?: number;
  allergens: string[];
  sizes: { name: string; price: number }[];
  extras: { name: string; price: number }[];
}

const EnhancedManageMenu: React.FC = () => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Convert menuData to enhanced format
  const convertToEnhancedItems = (): EnhancedMenuItem[] => {
    const items: EnhancedMenuItem[] = [];
    
    Object.entries(menuData).forEach(([category, menuItems]) => {
      menuItems.forEach(item => {
        const enhancedItem: EnhancedMenuItem = {
          id: item.id,
          name: item.name,
          description: item.description,
          image: item.image,
          price: item.variants?.[0]?.price || 0,
          category: category.toLowerCase().replace(/\s+/g, ''),
          available: true,
          tags: [],
          spiceLevel: 'none',
          preparationTime: 15,
          calories: 0,
          allergens: [],
          sizes: item.variants?.map(v => ({ name: v.size, price: v.price })) || [],
          extras: [],
          variants: item.variants
        };
        items.push(enhancedItem);
      });
    });
    
    return items;
  };

  // State
  const [items, setItems] = useState<EnhancedMenuItem[]>(convertToEnhancedItems);
  const [filteredItems, setFilteredItems] = useState<EnhancedMenuItem[]>(convertToEnhancedItems);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [editingItem, setEditingItem] = useState<EnhancedMenuItem | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showImagePreview, setShowImagePreview] = useState('');

  // Form state for adding/editing items
  const [formData, setFormData] = useState<MenuFormData>({
    name: '',
    description: '',
    price: 0,
    category: 'chicken',
    image: '',
    available: true,
    tags: [],
    spiceLevel: 'none',
    preparationTime: 15,
    calories: 0,
    allergens: [],
    sizes: [],
    extras: []
  });

  // Categories and options
  const categories = [
    { value: 'chicken', label: 'Fried Chicken' },
    { value: 'burgers', label: 'Burgers' },
    { value: 'pizza', label: 'Pizza' },
    { value: 'wraps', label: 'Wraps & Rolls' },
    { value: 'sides', label: 'Sides' },
    { value: 'desserts', label: 'Desserts' },
    { value: 'drinks', label: 'Drinks' }
  ];

  const allergenOptions = ['Gluten', 'Dairy', 'Eggs', 'Nuts', 'Sesame', 'Soy', 'Shellfish', 'Fish'];
  const tagOptions = ['Popular', 'New', 'Spicy', 'Vegetarian', 'Halal', 'Family Size', 'Limited Time'];

  // Filter items based on search and filters
  React.useEffect(() => {
    let filtered = items;

    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    if (availabilityFilter !== 'all') {
      const isAvailable = availabilityFilter === 'available';
      filtered = filtered.filter(item => item.available === isAvailable);
    }

    setFilteredItems(filtered);
  }, [items, searchTerm, selectedCategory, availabilityFilter]);

  // Handle image upload
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // In a real app, you would upload to a server
      // For now, we'll create a local URL
      const imageUrl = URL.createObjectURL(file);
      setFormData({ ...formData, image: imageUrl });
      
      toast({
        title: "Image Uploaded",
        description: "Image has been uploaded successfully."
      });
    }
  };

  // Handle form submission
  const handleSubmit = () => {
    if (!formData.name || !formData.description || formData.price <= 0) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const newItem: EnhancedMenuItem = {
      id: editingItem?.id || `item-${Date.now()}`,
      ...formData,
      variants: formData.sizes.length > 0 ? formData.sizes.map(s => ({ size: s.name, price: s.price })) : []
    };

    if (editingItem) {
      setItems(items.map(item => item.id === editingItem.id ? newItem : item));
      toast({
        title: "Item Updated",
        description: `${formData.name} has been updated successfully.`
      });
    } else {
      setItems([...items, newItem]);
      toast({
        title: "Item Added",
        description: `${formData.name} has been added to the menu.`
      });
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: 0,
      category: 'chicken',
      image: '',
      available: true,
      tags: [],
      spiceLevel: 'none',
      preparationTime: 15,
      calories: 0,
      allergens: [],
      sizes: [],
      extras: []
    });
    setEditingItem(null);
    setShowAddDialog(false);
  };

  const handleEdit = (item: EnhancedMenuItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category,
      image: item.image,
      available: item.available,
      tags: item.tags || [],
      spiceLevel: item.spiceLevel,
      preparationTime: item.preparationTime,
      calories: item.calories || 0,
      allergens: item.allergens,
      sizes: item.sizes || [],
      extras: item.extras || []
    });
    setShowAddDialog(true);
  };

  const handleDelete = (itemId: string) => {
    setItems(items.filter(item => item.id !== itemId));
    toast({
      title: "Item Deleted",
      description: "Menu item has been removed."
    });
  };

  const toggleAvailability = (itemId: string) => {
    setItems(items.map(item => 
      item.id === itemId 
        ? { ...item, available: !item.available }
        : item
    ));
  };

  const addSize = () => {
    setFormData({
      ...formData,
      sizes: [...formData.sizes, { name: '', price: 0 }]
    });
  };

  const addExtra = () => {
    setFormData({
      ...formData,
      extras: [...formData.extras, { name: '', price: 0 }]
    });
  };

  const removeSize = (index: number) => {
    setFormData({
      ...formData,
      sizes: formData.sizes.filter((_, i) => i !== index)
    });
  };

  const removeExtra = (index: number) => {
    setFormData({
      ...formData,
      extras: formData.extras.filter((_, i) => i !== index)
    });
  };

  const duplicateItem = (item: EnhancedMenuItem) => {
    const newItem: EnhancedMenuItem = {
      ...item,
      id: `item-${Date.now()}`,
      name: `${item.name} (Copy)`
    };
    setItems([...items, newItem]);
    toast({
      title: "Item Duplicated",
      description: `${item.name} has been duplicated.`
    });
  };

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Menu Management</h1>
            <p className="text-gray-600 mt-1">Manage your menu items, prices, and availability</p>
          </div>
          <Button onClick={() => setShowAddDialog(true)} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add New Item
          </Button>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="search">Search Items</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="search"
                    placeholder="Search menu items..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="availability">Availability</Label>
                <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Items</SelectItem>
                    <SelectItem value="available">Available Only</SelectItem>
                    <SelectItem value="unavailable">Unavailable Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button variant="outline" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export Menu
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Card key={item.id} className="group hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="relative">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-2 right-2 flex gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setShowImagePreview(item.image)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Switch
                      checked={item.available}
                      onCheckedChange={() => toggleAvailability(item.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                  {!item.available && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 rounded-t-lg flex items-center justify-center">
                      <Badge variant="destructive" className="text-lg">
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Unavailable
                      </Badge>
                    </div>
                  )}
                </div>
                
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <Badge variant="outline" className="capitalize">
                      {item.category}
                    </Badge>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-bold text-red-600">
                      £{item.price.toFixed(2)}
                    </span>
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex gap-1">
                        {item.tags.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(item)}
                      className="flex-1"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => duplicateItem(item)}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <Card className="mt-6">
            <CardContent className="text-center py-12">
              <ChefHat className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">No menu items found</h3>
              <p className="text-gray-500">Try adjusting your search or filters</p>
            </CardContent>
          </Card>
        )}

        {/* Add/Edit Item Dialog */}
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}
              </DialogTitle>
              <DialogDescription>
                {editingItem ? 'Update the details for this menu item' : 'Create a new item for your menu'}
              </DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="basic" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="basic">Basic Info</TabsTrigger>
                <TabsTrigger value="image">Image & Media</TabsTrigger>
                <TabsTrigger value="options">Sizes & Extras</TabsTrigger>
                <TabsTrigger value="details">Additional Details</TabsTrigger>
              </TabsList>

              {/* Basic Information */}
              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Item Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Enter item name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="price">Price (£) *</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value) || 0})}
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat.value} value={cat.value}>
                            {cat.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="preparationTime">Prep Time (minutes)</Label>
                    <Input
                      id="preparationTime"
                      type="number"
                      value={formData.preparationTime}
                      onChange={(e) => setFormData({...formData, preparationTime: parseInt(e.target.value) || 15})}
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Describe your menu item"
                    rows={3}
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="available"
                    checked={formData.available}
                    onCheckedChange={(checked) => setFormData({...formData, available: checked})}
                  />
                  <Label htmlFor="available">Available for order</Label>
                </div>
              </TabsContent>

              {/* Image & Media */}
              <TabsContent value="image" className="space-y-4">
                <div>
                  <Label>Item Image</Label>
                  <div className="mt-2">
                    {formData.image ? (
                      <div className="relative">
                        <img src={formData.image} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
                        <Button
                          size="sm"
                          variant="destructive"
                          className="absolute top-2 right-2"
                          onClick={() => setFormData({...formData, image: ''})}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                        <Image className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500 mb-4">Upload an image for your menu item</p>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <Upload className="h-4 w-4 mr-2" />
                          Choose Image
                        </Button>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* Sizes & Extras */}
              <TabsContent value="options" className="space-y-6">
                {/* Sizes */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Label>Size Options</Label>
                    <Button size="sm" variant="outline" onClick={addSize}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Size
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {formData.sizes.map((size, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          placeholder="Size name (e.g., Regular, Large)"
                          value={size.name}
                          onChange={(e) => {
                            const newSizes = [...formData.sizes];
                            newSizes[index].name = e.target.value;
                            setFormData({...formData, sizes: newSizes});
                          }}
                        />
                        <Input
                          type="number"
                          step="0.01"
                          placeholder="Additional price"
                          value={size.price}
                          onChange={(e) => {
                            const newSizes = [...formData.sizes];
                            newSizes[index].price = parseFloat(e.target.value) || 0;
                            setFormData({...formData, sizes: newSizes});
                          }}
                          className="w-32"
                        />
                        <Button size="sm" variant="destructive" onClick={() => removeSize(index)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Extras */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Label>Extra Options</Label>
                    <Button size="sm" variant="outline" onClick={addExtra}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Extra
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {formData.extras.map((extra, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          placeholder="Extra name (e.g., Extra Cheese, Bacon)"
                          value={extra.name}
                          onChange={(e) => {
                            const newExtras = [...formData.extras];
                            newExtras[index].name = e.target.value;
                            setFormData({...formData, extras: newExtras});
                          }}
                        />
                        <Input
                          type="number"
                          step="0.01"
                          placeholder="Additional price"
                          value={extra.price}
                          onChange={(e) => {
                            const newExtras = [...formData.extras];
                            newExtras[index].price = parseFloat(e.target.value) || 0;
                            setFormData({...formData, extras: newExtras});
                          }}
                          className="w-32"
                        />
                        <Button size="sm" variant="destructive" onClick={() => removeExtra(index)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Additional Details */}
              <TabsContent value="details" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="spiceLevel">Spice Level</Label>
                    <Select value={formData.spiceLevel} onValueChange={(value: any) => setFormData({...formData, spiceLevel: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">No Spice</SelectItem>
                        <SelectItem value="mild">Mild</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="hot">Hot</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="calories">Calories (optional)</Label>
                    <Input
                      id="calories"
                      type="number"
                      value={formData.calories}
                      onChange={(e) => setFormData({...formData, calories: parseInt(e.target.value) || 0})}
                      placeholder="Approximate calories"
                    />
                  </div>
                </div>

                <div>
                  <Label>Tags</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {tagOptions.map((tag) => (
                      <Badge
                        key={tag}
                        variant={formData.tags.includes(tag) ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => {
                          const newTags = formData.tags.includes(tag)
                            ? formData.tags.filter(t => t !== tag)
                            : [...formData.tags, tag];
                          setFormData({...formData, tags: newTags});
                        }}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Allergens</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {allergenOptions.map((allergen) => (
                      <Badge
                        key={allergen}
                        variant={formData.allergens.includes(allergen) ? "destructive" : "outline"}
                        className="cursor-pointer"
                        onClick={() => {
                          const newAllergens = formData.allergens.includes(allergen)
                            ? formData.allergens.filter(a => a !== allergen)
                            : [...formData.allergens, allergen];
                          setFormData({...formData, allergens: newAllergens});
                        }}
                      >
                        {allergen}
                      </Badge>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={resetForm}>
                Cancel
              </Button>
              <Button onClick={handleSubmit}>
                <Save className="h-4 w-4 mr-2" />
                {editingItem ? 'Update Item' : 'Add Item'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Image Preview Dialog */}
        <Dialog open={!!showImagePreview} onOpenChange={() => setShowImagePreview('')}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Image Preview</DialogTitle>
            </DialogHeader>
            <div className="text-center">
              <img src={showImagePreview} alt="Preview" className="max-w-full max-h-96 mx-auto rounded-lg" />
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default EnhancedManageMenu;