import { Routes } from '@angular/router';
import { ListaProductos } from '../components/lista-productos/lista-productos';
import { PresentacionComponente } from '../components/presentacion-componente/presentacion-componente';

export const routes: Routes = [
    {
        path: 'lista',
        component: ListaProductos
    },
    {
        path: 'presentacion',
        component: PresentacionComponente
    }
];
