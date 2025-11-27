import React, { useState, useEffect } from 'react';


function TituloDinamico() {
  
  const [texto, setTexto] = useState('');

 
  useEffect(() => {
    
    document.title = texto === '' ? 'React App' : texto;
    
   
    return () => {
      document.title = 'React App';
    };
  }, [texto]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          Alterar Título da Aba
        </h1>
        
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="tituloInput">
          Digite o novo título:
        </label>
        
        {/* Campo de input solicitado */}
        <input
          id="tituloInput"
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escreva algo aqui..."
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
        />

        <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
          <p className="text-sm text-gray-600 font-semibold uppercase tracking-wider mb-1">
            Texto Digitado:
          </p>
          {/* Exibição do texto digitado abaixo do input */}
          <p className="text-xl text-blue-800 break-words font-medium min-h-[1.75rem]">
            {texto || <span className="text-gray-400 italic">O texto aparecerá aqui...</span>}
          </p>
        </div>

        <p className="text-xs text-gray-500 mt-4 text-center">
          Olhe para a aba do seu navegador (topo da tela) enquanto digita!
        </p>
      </div>
    </div>
  );
}

// Componente Principal para renderizar 
export default function App() {
  return <TituloDinamico />;
}