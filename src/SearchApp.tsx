import React, { useState } from 'react';
import type { User } from './types';

const INITIAL_DATA: User[] = [
  { name: 'Alice', email: 'alice@mail.com', age: 25 },
  { name: 'Bob', email: 'bob@mail.com', age: 30 },
  { name: 'Charlie', email: 'charlie@mail.com', age: 22 },
  { name: 'Diana', email: 'diana@mail.com', age: 28 },
  { name: 'Eve', email: 'eve@mail.com', age: 35 },
];

export const SearchApp = () => {
  const [users] = useState<User[]>(INITIAL_DATA);
  const [filteredUsers, setFilteredUsers] = useState<User[]>(INITIAL_DATA);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const term = event.target.value;
    setSearchTerm(term);

    setFilteredUsers(
      users.filter((u) => u.name.toLowerCase().includes(term.toLowerCase())),
    );
  };

  const handleClear = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setSearchTerm('');
    setFilteredUsers(users);
  };

  const hasResults = filteredUsers.length > 0;

  return (
    <div
      style={{
        minHeight: '100vh',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
        background:
          'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(59,130,246,0.08))',
        padding: 32,
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          maxWidth: 640,
          width: '100%',
          backgroundColor: 'white',
          borderRadius: 16,
          padding: 24,
          boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
        }}
      >
        <h1 style={{ marginTop: 0 }}>User Search</h1>

        <div
          style={{
            display: 'flex',
            gap: 8,
            marginBottom: 16,
          }}
        >
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Search by name..."
            style={{
              flex: 1,
              padding: '8px 12px',
              borderRadius: 8,
              border: '1px solid #d1d5db',
            }}
          />
          <button
            onClick={handleClear}
            style={{
              padding: '8px 12px',
              borderRadius: 8,
              border: 'none',
              backgroundColor: '#ef4444',
              color: 'white',
              cursor: 'pointer',
            }}
          >
            Clear
          </button>
        </div>

        {hasResults ? (
          <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
            {filteredUsers.map((user) => (
              <li
                key={user.email}
                style={{
                  padding: 12,
                  borderRadius: 8,
                  border: '1px solid #e5e7eb',
                  marginBottom: 8,
                }}
              >
                <strong>{user.name}</strong> — {user.email} (Age: {user.age})
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ color: '#6b7280' }}>No results found</p>
        )}
      </div>
    </div>
  );
};

