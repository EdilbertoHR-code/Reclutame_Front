export default function Loading() {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center p-6">
      <div className="flex flex-col items-center space-y-4">
        {/* Círculo animado de carga (Spinner) */}
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
        
        {/* Texto de carga */}
        <p className="text-sm font-semibold text-primary">
          Cargando...
        </p>
      </div>
    </div>
  );
}