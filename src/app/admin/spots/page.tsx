'use client';

import { useState, useEffect } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { getSpots, updateSpot, deleteSpot } from '@/lib/data';
import type { Spot } from '@/lib/types';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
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
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminSpotsPage() {
    const [spots, setSpots] = useState<Spot[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    
    const [currentSpot, setCurrentSpot] = useState<Partial<Spot> | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    useEffect(() => {
        async function loadSpots() {
            setIsLoading(true);
            const loadedSpots = await getSpots();
            setSpots(loadedSpots);
            setIsLoading(false);
        }
        loadSpots();
    }, []);

    const handleSave = async () => {
        if (!currentSpot || !currentSpot.name || !currentSpot.address || !currentSpot.imageId) {
            alert('Por favor completa todos los campos.');
            return;
        }

        const id = currentSpot.id || `spot-${Date.now()}`;
        const updatedSpot = await updateSpot(id, { ...currentSpot, id } as Spot);
        
        setSpots(prevSpots => {
            const index = prevSpots.findIndex(s => s.id === id);
            if (index !== -1) {
                const newSpots = [...prevSpots];
                newSpots[index] = updatedSpot;
                return newSpots;
            }
            return [...prevSpots, updatedSpot];
        });

        resetDialog();
    }

    const resetDialog = () => {
        setIsDialogOpen(false);
        setCurrentSpot(null);
    }

    const handleAddNew = () => {
        setCurrentSpot({ name: '', description: '', address: '', imageId: '' });
        setIsDialogOpen(true);
    }

    const handleEdit = (spot: Spot) => {
        setCurrentSpot(spot);
        setIsDialogOpen(true);
    }

    const handleDelete = async (spotId: string) => {
        if(confirm('¿Estás seguro de que quieres eliminar este spot?')) {
            await deleteSpot(spotId);
            setSpots(prevSpots => prevSpots.filter(s => s.id !== spotId));
        }
    }

    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
            <h1 className="text-3xl sm:text-4xl font-headline font-bold text-accent">
                Gestión de Spots
            </h1>
            <Button onClick={handleAddNew}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Añadir Spot
            </Button>
        </div>

        <div className="rounded-lg border overflow-x-auto">
          <Table className="min-w-[600px]">
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Dirección</TableHead>
                <TableHead className="w-[120px]">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                [...Array(3)].map((_, i) => (
                    <TableRow key={i}>
                        <TableCell colSpan={3}><Skeleton className="h-8 w-full"/></TableCell>
                    </TableRow>
                ))
              ) : spots.map((spot) => (
                <TableRow key={spot.id}>
                  <TableCell className="font-medium">{spot.name}</TableCell>
                  <TableCell>{spot.address}</TableCell>
                  <TableCell className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={() => handleEdit(spot)}>
                        <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="destructive" size="icon" onClick={() => handleDelete(spot.id)}>
                        <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={(isOpen) => !isOpen && resetDialog()}>
            <DialogContent className="sm:max-w-xl">
                <DialogHeader>
                  <DialogTitle>{currentSpot?.id ? 'Editar Spot' : 'Añadir Nuevo Spot'}</DialogTitle>
                  <DialogDescription>
                      Rellena los detalles del spot aquí. Haz clic en guardar cuando hayas terminado.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">Nombre</Label>
                        <Input id="name" value={currentSpot?.name || ''} onChange={(e) => setCurrentSpot({...currentSpot, name: e.target.value})} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="description" className="text-right pt-2">Descripción</Label>
                        <Textarea id="description" value={currentSpot?.description || ''} onChange={(e) => setCurrentSpot({...currentSpot, description: e.target.value})} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="address" className="text-right">Dirección</Label>
                        <Input id="address" value={currentSpot?.address || ''} onChange={(e) => setCurrentSpot({...currentSpot, address: e.target.value})} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="imageId" className="text-right">ID de Imagen</Label>
                        <Input id="imageId" value={currentSpot?.imageId || ''} onChange={(e) => setCurrentSpot({...currentSpot, imageId: e.target.value})} className="col-span-3" placeholder="ej: spot-venice-beach" />
                    </div>
                </div>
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
