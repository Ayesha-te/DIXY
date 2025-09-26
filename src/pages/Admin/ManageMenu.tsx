import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Plus, Edit, Trash2, Search, Filter, ImageIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AdminLayout from '@/components/AdminLayout';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  available: boolean;
  tags: string[];
  options: {
    sizes?: Array<{ name: string; price: number }>;
    extras?: Array<{ name: string; price: number }>;
    spiceLevel?: boolean;
  };
  franchise: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  displayOrder: number;
}

const ManageMenu: React.FC = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedFranchise, setSelectedFranchise] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const franchises = [
    { id: 'all', name: 'All Franchises' },
    { id: 'westmorland', name: 'Dixy Chicken - Westmorland Rd' },
    { id: 'city-center', name: 'Dixy Chicken - City Center' },
    { id: 'riverside', name: 'Dixy Chicken - Riverside' }
  ];

  // Mock data
  useEffect(() => {
    const mockCategories: Category[] = [
      { id: 'starters', name: 'Starters & Sides', description: 'Appetizers and side dishes', displayOrder: 1 },
      { id: 'mains', name: 'Main Courses', description: 'Primary dishes', displayOrder: 2 },
      { id: 'burgers', name: 'Burgers', description: 'Beef, chicken and veggie burgers', displayOrder: 3 },
      { id: 'pizzas', name: 'Pizzas', description: 'Fresh baked pizzas', displayOrder: 4 },
      { id: 'wraps', name: 'Wraps & Rolls', description: 'Wraps and roll dishes', displayOrder: 5 },
      { id: 'beverages', name: 'Beverages', description: 'Soft drinks and juices', displayOrder: 6 },
      { id: 'desserts', name: 'Desserts', description: 'Sweet treats', displayOrder: 7 }
    ];

    const mockMenuItems: MenuItem[] = [
      {
        id: '1',
        name: 'Chicken Wings',
        description: 'Crispy chicken wings served with choice of sauce',
        price: 12.99,
        category: 'starters',
        image: '/src/assets/chicken-wings.jpg',
        available: true,
        tags: ['spicy', 'popular'],
        options: {
          sizes: [
            { name: '6 pieces', price: 0 },
            { name: '8 pieces', price: 2.00 },
            { name: '12 pieces', price: 4.00 }
          ],
          extras: [
            { name: 'Extra sauce', price: 0.50 },
            { name: 'Celery sticks', price: 1.00 }
          ],
          spiceLevel: true
        },
        franchise: 'all'
      },
      {
        id: '2',
        name: 'Margherita Pizza',
        description: 'Classic pizza with tomato, mozzarella and fresh basil',
        price: 14.99,
        category: 'pizzas',
        image: '/src/assets/margherita-pizza.jpg',
        available: true,
        tags: ['vegetarian', 'popular'],
        options: {
          sizes: [
            { name: '10 inch', price: 0 },
            { name: '12 inch', price: 3.00 },
            { name: '14 inch', price: 6.00 }
          ],
          extras: [
            { name: 'Extra cheese', price: 1.50 },
            { name: 'Mushrooms', price: 1.00 },
            { name: 'Pepperoni', price: 2.00 }
          ]
        },
        franchise: 'all'
      },
      {
        id: '3',
        name: 'Veggie Burger',
        description: 'Plant-based burger with lettuce, tomato and special sauce',
        price: 11.99,
        category: 'burgers',
        image: '/src/assets/veggie-burger.jpg',
        available: true,
        tags: ['vegetarian', 'healthy'],
        options: {
          extras: [
            { name: 'Cheese', price: 1.00 },
            { name: 'Avocado', price: 1.50 },
            { name: 'Bacon', price: 2.00 }
          ]
        },
        franchise: 'westmorland'
      }
    ];

    setCategories(mockCategories);
    setMenuItems(mockMenuItems);
    setLoading(false);
  }, []);

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesFranchise = selectedFranchise === 'all' || item.franchise === selectedFranchise || item.franchise === 'all';
    
    return matchesSearch && matchesCategory && matchesFranchise;
  });

  const handleAddItem = (newItem: Omit<MenuItem, 'id'>) => {
    const id = Date.now().toString();
    setMenuItems([...menuItems, { ...newItem, id }]);
    setShowAddDialog(false);
    toast({ title: "Item Added", description: "Menu item has been successfully added." });
  };

  const handleUpdateItem = (updatedItem: MenuItem) => {
    setMenuItems(menuItems.map(item => item.id === updatedItem.id ? updatedItem : item));
    setEditingItem(null);
    toast({ title: "Item Updated", description: "Menu item has been successfully updated." });
  };

  const handleDeleteItem = (id: string) => {
    setMenuItems(menuItems.filter(item => item.id !== id));
    toast({ title: "Item Deleted", description: "Menu item has been removed." });
  };

  const toggleAvailability = (id: string) => {
    setMenuItems(menuItems.map(item => 
      item.id === id ? { ...item, available: !item.available } : item
    ));
    toast({ 
      title: "Availability Updated", 
      description: "Item availability has been changed." 
    });
  };

  const MenuItemForm: React.FC<{
    item?: MenuItem;
    onSubmit: (item: MenuItem | Omit<MenuItem, 'id'>) => void;
    onCancel: () => void;
  }> = ({ item, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState<Omit<MenuItem, 'id'>>({
      name: item?.name || '',
      description: item?.description || '',
      price: item?.price || 0,
      category: item?.category || '',
      image: item?.image || '',
      available: item?.available ?? true,
      tags: item?.tags || [],
      options: item?.options || {},
      franchise: item?.franchise || 'all'
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (item) {
        onSubmit({ ...item, ...formData });
      } else {
        onSubmit(formData);
      }
    };

    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
          <div>
            <Label htmlFor="price">Price (£)</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
              required
            />
          </div>
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="category">Category</Label>
            <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="franchise">Franchise</Label>
            <Select value={formData.franchise} onValueChange={(value) => setFormData({ ...formData, franchise: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select franchise" />
              </SelectTrigger>
              <SelectContent>
                {franchises.map((franchise) => (
                  <SelectItem key={franchise.id} value={franchise.id}>
                    {franchise.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label htmlFor="image">Image URL</Label>
          <Input
            id="image"
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            placeholder="/src/assets/image.jpg"
          />
        </div>

        <div className="flex items-center space-x-2">
          <Switch
            id="available"
            checked={formData.available}
            onCheckedChange={(checked) => setFormData({ ...formData, available: checked })}
          />
          <Label htmlFor="available">Available</Label>
        </div>

        <div className="flex justify-end space-x-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">
            {item ? 'Update' : 'Add'} Item
          </Button>
        </div>
      </form>
    );
  };

  if (loading) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-48 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-6 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Menu Management</h1>
            <p className="text-gray-600 mt-1">Manage menu items across all franchises</p>
          </div>

        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Item
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Menu Item</DialogTitle>
              <DialogDescription>
                Create a new menu item for your franchise
              </DialogDescription>
            </DialogHeader>
            <MenuItemForm
              onSubmit={handleAddItem}
              onCancel={() => setShowAddDialog(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search menu items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedFranchise} onValueChange={setSelectedFranchise}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All Franchises" />
          </SelectTrigger>
          <SelectContent>
            {franchises.map((franchise) => (
              <SelectItem key={franchise.id} value={franchise.id}>
                {franchise.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <Card key={item.id} className={`relative ${!item.available ? 'opacity-60' : ''}`}>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-lg">{item.name}</CardTitle>
                  <CardDescription className="text-sm mt-1">
                    {item.description}
                  </CardDescription>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-lg font-bold text-primary">£{item.price.toFixed(2)}</span>
                  {!item.available && (
                    <Badge variant="secondary">Unavailable</Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-3">
              {item.image && (
                <div className="aspect-video bg-gray-100 rounded-md flex items-center justify-center">
                  <ImageIcon className="h-8 w-8 text-gray-400" />
                </div>
              )}
              
              <div className="flex flex-wrap gap-1">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex justify-between items-center pt-2">
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={item.available}
                    onCheckedChange={() => toggleAvailability(item.id)}
                  />
                  <span className="text-sm text-gray-600">Available</span>
                </div>

                <div className="flex space-x-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setEditingItem(item)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Edit Menu Item</DialogTitle>
                        <DialogDescription>
                          Update the details for this menu item
                        </DialogDescription>
                      </DialogHeader>
                      {editingItem && (
                        <MenuItemForm
                          item={editingItem}
                          onSubmit={handleUpdateItem}
                          onCancel={() => setEditingItem(null)}
                        />
                      )}
                    </DialogContent>
                  </Dialog>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Menu Item</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "{item.name}"? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDeleteItem(item.id)}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500">
            <Filter className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium">No items found</h3>
            <p className="mt-2">Try adjusting your search or filters</p>
          </div>
        </div>
      )}
      </div>
    </AdminLayout>
  );
};

export default ManageMenu;