import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';





export default function MainLayout({ children }) {
    return (
        <div className="app-layout">               {/* Fila horizontal: izquierda + derecha */}
            <Sidebar />                              {/* Columna izquierda */}

            <div className="app-content-wrapper">    {/* Columna derecha en sentido VERTICAL */}
                <Topbar />                             {/* Fila 1 de la derecha (arriba) */}
                <main className="app-main">            {/* Fila 2 de la derecha (abajo) */}
                    {children}
                </main>
            </div>
        </div>
    );
}