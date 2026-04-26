import { useEffect, useState } from "react";
import { Card, CardContent, Button, Input } from "./components/index.jsx";
import { Button } from "./components";
import { Input } from "./components";
import { Home, MapPin, Phone, Plus, Trash } from "lucide-react";

export default function App() {
  const [search, setSearch] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const defaultProperties = [
    {
      id: 1,
      title: "Modern Beach Villa",
      location: "Diani Beach, Kenya",
      price: "KES 25,000,000",
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    }
  ];

  const [properties, setProperties] = useState(defaultProperties);

  const [newProperty, setNewProperty] = useState({
    title: "",
    location: "",
    price: "",
    image: ""
  });

  const login = () => {
    setLoggedIn(true);
  };

  const addProperty = () => {
    setProperties([
      {
        ...newProperty,
        id: Date.now(),
        image: newProperty.image || "https://images.unsplash.com/photo-1560518883-ce09059eeffa"
      },
      ...properties
    ]);
  };

  const deleteProperty = (id) => {
    setProperties(properties.filter(p => p.id !== id));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Coast Range Properties</h1>

      {!loggedIn && (
        <button onClick={login}>Login Admin</button>
      )}

      {loggedIn && (
        <div>
          <h2>Admin Dashboard</h2>
          <Input placeholder="Title" onChange={e => setNewProperty({...newProperty, title: e.target.value})} />
          <Input placeholder="Location" onChange={e => setNewProperty({...newProperty, location: e.target.value})} />
          <Input placeholder="Price" onChange={e => setNewProperty({...newProperty, price: e.target.value})} />
          <Button onClick={addProperty}>Add Property</Button>
        </div>
      )}

      <Input placeholder="Search..." onChange={e => setSearch(e.target.value)} />

      <div>
        {properties
          .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
          .map(p => (
            <Card key={p.id}>
              <CardContent>
                <h3>{p.title}</h3>
                <p>{p.location}</p>
                <p>{p.price}</p>
                {loggedIn && <button onClick={() => deleteProperty(p.id)}>Delete</button>}
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  );
}
