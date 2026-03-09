'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from './components/ui/card';
import { User, Loader2, AlertCircle, Search } from 'lucide-react';
import { Button } from './components/ui/button';

// CONTRATO
interface UserData {
  id: number;
  name: string;
  email: string;
  company: { name: string };
}

export default function UsuariosPage() {
  const [users, setUsers] = useState<UserData[]>([]); // dadoJson
  const [loading, setLoading] = useState(true); // carregamento dos dados
  const [error, setError] = useState<string | null>(null); // erro api
  const [searchTerm, setSearchTerm] = useState(""); // busca

  // CONEXÃO COM API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        // TRATAR ERRO
        if (!response.ok) throw new Error("Falha ao conectar com o servidor");

        // se der certo
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError("Erro desconhecido");
      } finally {
        setLoading(false); // sempre executa
      }
    };

    fetchUsers();
  }, []);

  // BUSCA
  const filtro = users.filter((u) =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return(
    <div>
      <header>
        <h1>Diretório de Usuários</h1>
        <div>
          <Search/>
          <input type="text" placeholder='Filtrar por nome...' onChange ={(e) => setSearchTerm(e.target.value)}/>
        </div>
      </header>
      {/*Renderização condiciona*/}
      {loading && (
        <div>
          <Loader2/>
          <p>Sincronizando dados...</p>
        </div>

      )}
    </div>
  );


}