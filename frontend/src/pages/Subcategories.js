import React, { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import { toast } from 'sonner';
import { Search, Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import apiClient from '@/utils/api';

const Subcategories = () => {
  const [subcategories, setSubcategories] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filteredSubcategories, setFilteredSubcategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category_id: '',
    image: '',
    status: 'Active',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSubcategories();
    fetchCategories();
  }, []);

  useEffect(() => {
    const filtered = subcategories.filter((subcat) =>
      subcat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (subcat.category_name && subcat.category_name.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    setFilteredSubcategories(filtered);
  }, [searchTerm, subcategories]);

  const fetchSubcategories = async () => {
    try {
      const response = await apiClient.get('/subcategories');
      setSubcategories(response.data);
    } catch (error) {
      toast.error('Failed to fetch subcategories');
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await apiClient.get('/categories');
      setCategories(response.data);
    } catch (error) {
      toast.error('Failed to fetch categories');
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error('File size must be less than 10MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdd = async () => {
    if (!formData.name.trim() || !formData.category_id) {
      toast.error('Subcategory name and category are required');
      return;
    }
    setLoading(true);
    try {
      await apiClient.post('/subcategories', formData);
      toast.success('Subcategory added successfully');
      setShowAddDialog(false);
      setFormData({ name: '', category_id: '', image: '', status: 'Active' });
      fetchSubcategories();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to add subcategory');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async () => {
    if (!formData.name.trim() || !formData.category_id) {
      toast.error('Subcategory name and category are required');
      return;
    }
    setLoading(true);
    try {
      await apiClient.put(`/subcategories/${selectedSubcategory.id}`, formData);
      toast.success('Subcategory updated successfully');
      setShowEditDialog(false);
      setSelectedSubcategory(null);
      setFormData({ name: '', category_id: '', image: '', status: 'Active' });
      fetchSubcategories();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to update subcategory');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await apiClient.delete(`/subcategories/${selectedSubcategory.id}`);
      toast.success('Subcategory deleted successfully');
      setShowDeleteDialog(false);
      setSelectedSubcategory(null);
      fetchSubcategories();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to delete subcategory');
    } finally {
      setLoading(false);
    }
  };

  const openEditDialog = (subcategory) => {
    setSelectedSubcategory(subcategory);
    setFormData({
      name: subcategory.name,
      category_id: subcategory.category_id,
      image: subcategory.image || '',
      status: subcategory.status,
    });
    setShowEditDialog(true);
  };

  const openDeleteDialog = (subcategory) => {
    setSelectedSubcategory(subcategory);
    setShowDeleteDialog(true);
  };

  return (
    <Layout>
      <div className="p-6" data-testid="subcategories-page">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <h1 className="text-2xl font-bold text-gray-800">Sub Category</h1>
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Search subcategories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                data-testid="subcategory-search-input"
                className="pl-10"
              />
            </div>
          </div>
          <Button
            onClick={() => setShowAddDialog(true)}
            data-testid="add-subcategory-button"
            className="bg-purple-700 hover:bg-purple-800"
          >
            <Plus size={20} className="mr-2" />
            Add New
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-yellow-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Id</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Sub Category Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Category Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Image</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredSubcategories.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                    No subcategories found
                  </td>
                </tr>
              ) : (
                filteredSubcategories.map((subcategory, index) => (
                  <tr key={subcategory.id} className="border-b hover:bg-gray-50" data-testid={`subcategory-row-${index}`}>
                    <td className="px-6 py-4 text-sm text-gray-600">{index + 1}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">{subcategory.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{subcategory.category_name || 'N/A'}</td>
                    <td className="px-6 py-4">
                      {subcategory.image ? (
                        <img src={subcategory.image} alt={subcategory.name} className="w-12 h-12 object-cover rounded" />
                      ) : (
                        <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">
                          No image
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          subcategory.status === 'Active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {subcategory.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() => openEditDialog(subcategory)}
                          data-testid={`edit-subcategory-${index}`}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Pencil size={18} />
                        </button>
                        <button
                          onClick={() => openDeleteDialog(subcategory)}
                          data-testid={`delete-subcategory-${index}`}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent data-testid="add-subcategory-modal">
          <DialogHeader>
            <DialogTitle>Add Sub Category</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sub Category Name</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter subcategory name"
                data-testid="add-subcategory-name-input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <Select value={formData.category_id} onValueChange={(value) => setFormData({ ...formData, category_id: value })}>
                <SelectTrigger data-testid="add-subcategory-category-select">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Upload Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                data-testid="add-subcategory-image-input"
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
              />
              {formData.image && (
                <img src={formData.image} alt="Preview" className="mt-2 w-20 h-20 object-cover rounded" />
              )}
              <p className="text-xs text-gray-500 mt-1">Maximum file size: 10MB</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                <SelectTrigger data-testid="add-subcategory-status-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>Cancel</Button>
            <Button onClick={handleAdd} disabled={loading} data-testid="add-subcategory-save-button" className="bg-purple-700 hover:bg-purple-800">
              {loading ? 'Saving...' : 'Save'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent data-testid="edit-subcategory-modal">
          <DialogHeader>
            <DialogTitle>Edit Sub Category</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sub Category Name</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter subcategory name"
                data-testid="edit-subcategory-name-input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <Select value={formData.category_id} onValueChange={(value) => setFormData({ ...formData, category_id: value })}>
                <SelectTrigger data-testid="edit-subcategory-category-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Upload Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                data-testid="edit-subcategory-image-input"
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
              />
              {formData.image && (
                <img src={formData.image} alt="Preview" className="mt-2 w-20 h-20 object-cover rounded" />
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                <SelectTrigger data-testid="edit-subcategory-status-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>Cancel</Button>
            <Button onClick={handleEdit} disabled={loading} data-testid="edit-subcategory-save-button" className="bg-purple-700 hover:bg-purple-800">
              {loading ? 'Saving...' : 'Save'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent data-testid="delete-subcategory-modal">
          <AlertDialogHeader>
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                <Trash2 className="text-red-600" size={32} />
              </div>
            </div>
            <AlertDialogTitle className="text-center text-xl">Delete</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              Are you sure you want to delete?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row justify-center gap-3">
            <AlertDialogCancel className="mt-0">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={loading}
              data-testid="delete-subcategory-confirm-button"
              className="bg-purple-700 hover:bg-purple-800"
            >
              {loading ? 'Deleting...' : 'Confirm'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Layout>
  );
};

export default Subcategories;