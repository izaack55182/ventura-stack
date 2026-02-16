import type { MetaFunction } from 'react-router';
// Usa la ruta relativa correcta para los tipos generados
import type { Route } from './+types/index'; 

// COMPONENTS
// Importamos el componente Home (asegúrate que el archivo se llame home.tsx)
import Home from '../components/home';

// Si no necesitas datos dinámicos, puedes definir un loader simple o quitar el tipo de meta
export async function loader() {
    return { title: "Codenity Stack - Home" };
}

export default function Index() {
    return <Home />;
}

// Corregimos la función meta para que use los datos del loader de este archivo
export const meta: MetaFunction<typeof loader> = ({ data }) => {
    return [{ title: data?.title ?? "Codenity Stack" }];
};