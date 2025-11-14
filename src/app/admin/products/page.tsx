'use client';

import { useState, useMemo, useEffect } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { updateProduct, deleteProduct, getProducts } from '@/lib/data';
import type { Product } from '@/lib/types';
import { PlusCircle, Edit, Trash2, ChevronLeft, ChevronRight, Zap, Timer } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogClose
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from '@/components/ui/scroll-area';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { CountdownTimer } from '@/components/countdown-timer';
import { useCollection, useMemoFirebase } from '@/firebase';
import { collection, Timestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { Skeleton } from '@/components/ui/skeleton';

const URUGUAY_VAT = 0.22;

export default function AdminProductsPage() {
    const firestore = useFirestore();
    const productsQuery = useMemoFirebase(() => collection(firestore, 'products'), [firestore]);
    const { data: products, isLoading, error } = useCollection<Product>(productsQuery);

    const [currentProduct, setCurrentProduct] = useState<Partial<Product> | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);
    
    const [isNewCategory, setIsNewCategory] = useState(false);
    const [newCategoryName, setNewCategoryName] = useState('');
    const [isNewSubCategory, setIsNewSubCategory] = useState(false);
    const [newSubCategoryName, setNewSubCategoryName] = useState('');

    const router = useRouter();


    useEffect(() => {
        if (currentProduct && !currentProduct.salePrice) {
            const baseCost = currentProduct.baseCost || 0;
            const desiredProfit = currentProduct.desiredProfit || 0;
            const finalPrice = (baseCost + desiredProfit) * (1 + URUGUAY_VAT);
            setCurrentProduct(p => ({ ...p, price: finalPrice }));
        }
    }, [currentProduct?.baseCost, currentProduct?.desiredProfit, currentProduct?.salePrice]);

    const categories = useMemo(() => [...new Set(products?.map(p => p.category) || [])], [products]);
    
    const subCategoriesByCategory = useMemo(() => {
        return products?.reduce((acc, product) => {
            if (!product.category || !product.subCategory) return acc;
            if (!acc[product.category]) {
                acc[product.category] = [];
            }
            if (!acc[product.category].includes(product.subCategory)) {
                acc[product.category].push(product.subCategory);
            }
            return acc;
        }, {} as Record<string, string[]>) || {};
    }, [products]);

    const paginatedProducts = useMemo(() => {
        if (!products) return [];
        const startIndex = (currentPage - 1) * itemsPerPage;
        return products.slice(startIndex, startIndex + itemsPerPage);
    }, [products, currentPage, itemsPerPage]);

    const totalPages = Math.ceil((products?.length || 0) / itemsPerPage);

    const handleSave = async () => {
        let productToSave = { ...currentProduct };
    
        if (isNewCategory && newCategoryName) {
            productToSave.category = newCategoryName;
        }
        if (isNewSubCategory && newSubCategoryName) {
            productToSave.subCategory = newSubCategoryName;
        }
    
        if (!productToSave.name || !productToSave.category || !productToSave.subCategory || !productToSave.imageUrls || productToSave.imageUrls.length === 0 || productToSave.imageUrls[0] === '') {
            alert('Por favor completa todos los campos requeridos, incluyendo al menos una URL de imagen.');
            return;
        }

        if (productToSave.hotOfferUntil && (!productToSave.salePrice || productToSave.salePrice <= 0)) {
            alert('Para activar una Oferta Relámpago, debes establecer un Precio de Oferta válido.');
            return;
        }

        const id = productToSave.id || `prod-${Date.now()}`;
        
        // Convert ISO string back to Timestamp if it is a string
        if (typeof productToSave.hotOfferUntil === 'string') {
          productToSave.hotOfferUntil = Timestamp.fromDate(new Date(productToSave.hotOfferUntil));
        }

        await updateProduct(id, productToSave as Product);

        resetDialog();
        router.refresh();
    }

    const resetDialog = () => {
        setIsDialogOpen(false);
        setCurrentProduct(null);
        setIsNewCategory(false);
        setNewCategoryName('');
        setIsNewSubCategory(false);
        setNewSubCategoryName('');
    }

    const handleAddNew = () => {
        setCurrentProduct({ name: '', description: '', price: 0, baseCost: 0, desiredProfit: 0, category: '', subCategory: '' , imageUrls: [''], stock: 0, status: 'active' });
        setIsDialogOpen(true);
    }

    const handleEdit = (product: Product) => {
        setCurrentProduct(product);
        setIsDialogOpen(true);
    }

    const handleDelete = async (productId: string) => {
        if(confirm('¿Estás seguro de que quieres eliminar este producto?')) {
            await deleteProduct(productId);
            router.refresh();
        }
    }
    
    const handleCategoryChange = (value: string) => {
        if (value === 'nueva-categoria') {
            setIsNewCategory(true);
            setCurrentProduct(prev => ({...prev, category: '', subCategory: ''}));
        } else {
            setIsNewCategory(false);
            setNewCategoryName('');
            setCurrentProduct(prev => ({...prev, category: value, subCategory: ''}));
        }
    }
    
    const handleSubCategoryChange = (value: string) => {
        if (value === 'nueva-subcategoria') {
           setIsNewSubCategory(true);
           setCurrentProduct(prev => ({...prev, subCategory: ''}));
        } else {
            setIsNewSubCategory(false);
            setNewSubCategoryName('');
            setCurrentProduct(prev => ({...prev, subCategory: value}));
        }
    }

    const handleImageUrlChange = (index: number, value: string) => {
        const newImageUrls = [...(currentProduct?.imageUrls || [])];
        newImageUrls[index] = value;
        setCurrentProduct({ ...currentProduct, imageUrls: newImageUrls });
    };

    const addImageUrlField = () => {
        setCurrentProduct({
            ...currentProduct,
            imageUrls: [...(currentProduct?.imageUrls || []), ''],
        });
    };

    const currentSubcategories = useMemo(() => {
        if (currentProduct?.category && !isNewCategory) {
            return subCategoriesByCategory[currentProduct.category] || [];
        }
        return [];
    }, [currentProduct?.category, isNewCategory, subCategoriesByCategory]);

    const activateHotOffer = () => {
        if (currentProduct) {
            const expiryDate = new Date();
            expiryDate.setHours(expiryDate.getHours() + 24);
            setCurrentProduct({ ...currentProduct, hotOfferUntil: expiryDate.toISOString() });
        }
    };


    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
            <h1 className="text-4xl font-headline font-bold text-accent">
                Gestión de Productos
            </h1>
            <Button onClick={handleAddNew}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Añadir Producto
            </Button>
        </div>

        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Estado</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Oferta Relámpago</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Precio</TableHead>
                <TableHead className="w-[120px]">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                [...Array(5)].map((_, i) => (
                    <TableRow key={i}>
                        <TableCell colSpan={6}>
                            <Skeleton className="h-8 w-full"/>
                        </TableCell>
                    </TableRow>
                ))
              ) : paginatedProducts.map((product) => {
                const offerUntil = product.hotOfferUntil ? (product.hotOfferUntil as any).toDate ? (product.hotOfferUntil as any).toDate() : new Date(product.hotOfferUntil as string) : null;
                const isHot = offerUntil && offerUntil > new Date();

                return (
                    <TableRow key={product.id} className={cn(product.status === 'paused' && 'bg-muted/50')}>
                    <TableCell>
                        <Badge variant={product.status === 'active' ? 'secondary' : 'destructive'}>
                        {product.status === 'active' ? 'Activo' : 'Pausado'}
                        </Badge>
                    </TableCell>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>
                        {isHot && product.hotOfferUntil ? (
                            <div className="flex items-center gap-2 text-yellow-400 font-bold">
                                <Timer className="h-4 w-4" />
                                <CountdownTimer expiryTimestamp={offerUntil.toISOString()} />
                            </div>
                        ) : (
                            <span className="text-muted-foreground">-</span>
                        )}
                    </TableCell>
                    <TableCell>
                        <Badge variant={product.stock > 5 ? 'outline' : 'destructive'}>
                        {product.stock}
                        </Badge>
                    </TableCell>
                    <TableCell>
                        {isHot && product.salePrice ? (
                            <div className="flex items-baseline gap-2">
                                <span className="text-xl font-bold text-yellow-400">${product.salePrice.toFixed(2)}</span>
                                <s className="text-sm text-muted-foreground">${product.price.toFixed(2)}</s>
                            </div>
                        ) : (
                            <span>${product.price.toFixed(2)}</span>
                        )}
                    </TableCell>
                    <TableCell className="flex gap-2">
                        <Button variant="outline" size="icon" onClick={() => handleEdit(product)}>
                            <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="destructive" size="icon" onClick={() => handleDelete(product.id)}>
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </TableCell>
                    </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
                Página {currentPage} de {totalPages}
            </div>
            <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>
                    <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>
                    <ChevronRight className="h-4 w-4" />
                </Button>
            </div>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={(isOpen) => !isOpen && resetDialog()}>
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{currentProduct?.id ? 'Editar Producto' : 'Añadir Nuevo Producto'}</DialogTitle>
                  <DialogDescription>
                      Rellena los detalles del producto aquí. Haz clic en guardar cuando hayas terminado.
                  </DialogDescription>
                </DialogHeader>
                <ScrollArea className="max-h-[70vh] pr-6">
                  <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-4 items-center gap-4">
                          <Label htmlFor="name" className="text-right">Nombre</Label>
                          <Input id="name" value={currentProduct?.name || ''} onChange={(e) => setCurrentProduct({...currentProduct, name: e.target.value})} className="col-span-3" />
                      </div>
                      <div className="grid grid-cols-4 items-start gap-4">
                          <Label htmlFor="description" className="text-right pt-2">Descripción</Label>
                          <Textarea id="description" value={currentProduct?.description || ''} onChange={(e) => setCurrentProduct({...currentProduct, description: e.target.value})} className="col-span-3" />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                          <Label htmlFor="baseCost" className="text-right">Precio Base</Label>
                          <Input id="baseCost" type="number" value={currentProduct?.baseCost || 0} onChange={(e) => setCurrentProduct({...currentProduct, baseCost: parseFloat(e.target.value) || 0})} className="col-span-3" />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                          <Label htmlFor="desiredProfit" className="text-right">Ganancia Deseada</Label>
                          <Input id="desiredProfit" type="number" value={currentProduct?.desiredProfit || 0} onChange={(e) => setCurrentProduct({...currentProduct, desiredProfit: parseFloat(e.target.value) || 0})} className="col-span-3" />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                          <Label htmlFor="price" className="text-right">Precio de Lista</Label>
                          <Input id="price" type="number" value={currentProduct?.price?.toFixed(2) || 0} readOnly className="col-span-3 bg-muted" />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="stock" className="text-right">Stock</Label>
                            <Input id="stock" type="number" value={currentProduct?.stock || 0} onChange={(e) => setCurrentProduct({ ...currentProduct, stock: parseInt(e.target.value, 10) || 0 })} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="status" className="text-right">Publicado</Label>
                            <Switch id="status" checked={currentProduct?.status === 'active'} onCheckedChange={(checked) => setCurrentProduct({ ...currentProduct, status: checked ? 'active' : 'paused' })} />
                        </div>
                        <div className="grid grid-cols-4 items-start gap-4">
                            <Label className="text-right pt-2">Oferta Relámpago</Label>
                            <div className="col-span-3 space-y-4 rounded-md border p-4 bg-muted/50">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="sale-price">Precio de Oferta</Label>
                                    <Input 
                                      id="sale-price" 
                                      type="number" 
                                      className="w-32"
                                      placeholder="Ej: 49.99"
                                      value={currentProduct?.salePrice || ''}
                                      onChange={(e) => setCurrentProduct({...currentProduct, salePrice: parseFloat(e.target.value) || undefined})}
                                    />
                                </div>
                                <div className="flex items-center justify-between">
                                    {currentProduct?.hotOfferUntil && new Date(currentProduct.hotOfferUntil as string) > new Date() ? (
                                        <div className='flex items-center gap-2 text-sm'>
                                            <span>Activa hasta: {new Date(currentProduct.hotOfferUntil as string).toLocaleString()}</span>
                                            <Button variant="ghost" size="sm" onClick={() => setCurrentProduct({...currentProduct, hotOfferUntil: undefined, salePrice: undefined})}>Cancelar</Button>
                                        </div>
                                    ) : (
                                        <Button variant="outline" size="sm" onClick={activateHotOffer}><Zap className="mr-2 h-4 w-4 text-yellow-400" /> Activar Oferta 24hs</Button>
                                    )}
                                </div>
                            </div>
                        </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                          <Label htmlFor="category" className="text-right">Categoría</Label>
                           <Select value={isNewCategory ? 'nueva-categoria' : currentProduct?.category || ''} onValueChange={handleCategoryChange}>
                              <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Selecciona una categoría" />
                              </SelectTrigger>
                              <SelectContent>
                                {categories.map(cat => (
                                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                ))}
                                <SelectItem value="nueva-categoria">Crear nueva categoría...</SelectItem>
                              </SelectContent>
                            </Select>
                      </div>
                      {isNewCategory && (
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="new-category" className="text-right">Nueva Categoría</Label>
                            <Input id="new-category" value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} className="col-span-3" placeholder="Nombre de la categoría"/>
                        </div>
                      )}
                      {(currentProduct?.category || newCategoryName) && (
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="subCategory" className="text-right">Subcategoría</Label>
                            <Select 
                                value={isNewSubCategory ? 'nueva-subcategoria' : currentProduct?.subCategory || ''} 
                                onValueChange={handleSubCategoryChange} 
                                disabled={isNewCategory || !currentProduct?.category}
                            >
                              <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Selecciona una subcategoría" />
                              </SelectTrigger>
                              <SelectContent>
                                {currentSubcategories.map(sub => (
                                  <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                                ))}
                                <SelectItem value="nueva-subcategoria">Crear nueva subcategoría...</SelectItem>
                              </SelectContent>
                            </Select>
                        </div>
                      )}
                      {isNewSubCategory && (
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="new-subcategory" className="text-right">Nueva Subcategoría</Label>
                            <Input id="new-subcategory" value={newSubCategoryName} onChange={(e) => setNewSubCategoryName(e.target.value)} className="col-span-3" placeholder="Nombre de la subcategoría"/>
                        </div>
                      )}
                      
                        <div className="grid grid-cols-4 items-start gap-4">
                            <Label className="text-right pt-2">URLs de Imagen</Label>
                            <div className="col-span-3 space-y-2">
                                {(currentProduct?.imageUrls || ['']).map((url, index) => (
                                    <Input
                                        key={index}
                                        placeholder={`URL de Imagen ${index + 1}`}
                                        value={url}
                                        onChange={(e) => handleImageUrlChange(index, e.target.value)}
                                    />
                                ))}
                                <Button variant="outline" size="sm" onClick={addImageUrlField}>
                                    Añadir otra URL de imagen
                                </Button>
                            </div>
                        </div>

                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="videoUrl" className="text-right">URL de Video</Label>
                            <Input
                                id="videoUrl"
                                placeholder="URL de Video (opcional)"
                                value={currentProduct?.videoUrl || ''}
                                onChange={(e) => setCurrentProduct({ ...currentProduct, videoUrl: e.target.value })}
                                className="col-span-3"
                            />
                        </div>
                  </div>
                </ScrollArea>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline" onClick={resetDialog}>Cancelar</Button>
                    </DialogClose>
                    <Button onClick={handleSave}>Guardar Cambios</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </div>
    );
}
