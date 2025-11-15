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
import { getSkateEvents, updateEvent, deleteEvent } from '@/lib/data';
import type { SkateEvent } from '@/lib/types';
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

export default function AdminEventsPage() {
    const [events, setEvents] = useState<SkateEvent[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const [currentEvent, setCurrentEvent] = useState<Partial<SkateEvent> | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    useEffect(() => {
        async function loadEvents() {
            setIsLoading(true);
            const loadedEvents = await getSkateEvents();
            setEvents(loadedEvents);
            setIsLoading(false);
        }
        loadEvents();
    }, []);

    const handleSave = async () => {
        if (!currentEvent || !currentEvent.name || !currentEvent.address || !currentEvent.date || !currentEvent.imageId) {
            alert('Por favor completa todos los campos.');
            return;
        }

        const id = currentEvent.id || `evt-${Date.now()}`;
        const updatedEvent = await updateEvent(id, { ...currentEvent, id } as SkateEvent);
        
        setEvents(prevEvents => {
            const index = prevEvents.findIndex(e => e.id === id);
            if (index !== -1) {
                const newEvents = [...prevEvents];
                newEvents[index] = updatedEvent;
                return newEvents;
            }
            return [...prevEvents, updatedEvent];
        });

        resetDialog();
    }

    const resetDialog = () => {
        setIsDialogOpen(false);
        setCurrentEvent(null);
    }

    const handleAddNew = () => {
        setCurrentEvent({ name: '', description: '', address: '', date: new Date().toISOString().split('T')[0], imageId: '' });
        setIsDialogOpen(true);
    }

    const handleEdit = (event: SkateEvent) => {
        setCurrentEvent(event);
        setIsDialogOpen(true);
    }

    const handleDelete = async (eventId: string) => {
        if(confirm('¿Estás seguro de que quieres eliminar este evento?')) {
            await deleteEvent(eventId);
            setEvents(prevEvents => prevEvents.filter(e => e.id !== eventId));
        }
    }

    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
            <h1 className="text-3xl sm:text-4xl font-headline font-bold text-accent">
                Gestión de Eventos
            </h1>
            <Button onClick={handleAddNew}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Añadir Evento
            </Button>
        </div>

        <div className="rounded-lg border overflow-x-auto">
          <Table className="min-w-[600px]">
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Dirección</TableHead>
                <TableHead className="w-[120px]">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                 [...Array(3)].map((_, i) => (
                    <TableRow key={i}>
                        <TableCell colSpan={4}><Skeleton className="h-8 w-full"/></TableCell>
                    </TableRow>
                 ))
              ) : events.map((event) => (
                <TableRow key={event.id}>
                  <TableCell className="font-medium">{event.name}</TableCell>
                  <TableCell>{new Date(event.date).toLocaleDateString('es-ES')}</TableCell>
                  <TableCell>{event.address}</TableCell>
                  <TableCell className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={() => handleEdit(event)}>
                        <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="destructive" size="icon" onClick={() => handleDelete(event.id)}>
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
                  <DialogTitle>{currentEvent?.id ? 'Editar Evento' : 'Añadir Nuevo Evento'}</DialogTitle>
                  <DialogDescription>
                      Rellena los detalles del evento aquí. Haz clic en guardar cuando hayas terminado.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">Nombre</Label>
                        <Input id="name" value={currentEvent?.name || ''} onChange={(e) => setCurrentEvent({...currentEvent, name: e.target.value})} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="description" className="text-right pt-2">Descripción</Label>
                        <Textarea id="description" value={currentEvent?.description || ''} onChange={(e) => setCurrentEvent({...currentEvent, description: e.target.value})} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="address" className="text-right">Dirección</Label>
                        <Input id="address" value={currentEvent?.address || ''} onChange={(e) => setCurrentEvent({...currentEvent, address: e.target.value})} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="date" className="text-right">Fecha</Label>
                        <Input id="date" type="date" value={currentEvent?.date || ''} onChange={(e) => setCurrentEvent({...currentEvent, date: e.target.value})} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="imageId" className="text-right">ID de Imagen</Label>
                        <Input id="imageId" value={currentEvent?.imageId || ''} onChange={(e) => setCurrentEvent({...currentEvent, imageId: e.target.value})} className="col-span-3" placeholder="ej: event-tampa-pro" />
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
