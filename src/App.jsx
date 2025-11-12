
import { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Card from 'react-bootstrap/Card';
import Alert from 'react-bootstrap/Alert';
import Navbar from 'react-bootstrap/Navbar';
import { profiles as defaultProfiles } from './data/profiles.js';
import './custom.css'; // 🌸 pastel theme

export default function App() {
  // 🧠 State management
  const [people, setPeople] = useState(() => {
    const saved = localStorage.getItem('profiles');
    return saved ? JSON.parse(saved) : defaultProfiles;
  });
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState('');
  const [sortByLikes, setSortByLikes] = useState(false);

  // 💾 Save profiles to localStorage
  useEffect(() => {
    localStorage.setItem('profiles', JSON.stringify(people));
  }, [people]);

  // 🌗 Dark mode toggle persistence
  useEffect(() => {
    const storedTheme = localStorage.getItem('darkMode');
    if (storedTheme === 'true') setDarkMode(true);
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  // ➕ Add profile
  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = name.trim();

    if (!trimmed) {
      setError('Name is required.');
      return;
    }
    const exists = people.some(
      (p) => p.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) {
      setError('This name already exists.');
      return;
    }

    const newProfile = {
      id: Date.now(),
      name: trimmed,
      likes: 0,
    };
    setPeople([...people, newProfile]);
    setName('');
    setError('');
  };

  // 👍 Like
  const handleLike = (id) => {
    setPeople((ps) =>
      ps.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
    );
  };

  // 🗑 Delete
  const handleDelete = (id) => {
    setPeople((ps) => ps.filter((p) => p.id !== id));
  };

  // ✏ Edit
  const handleEditStart = (id, currentName) => {
    setEditingId(id);
    setEditName(currentName);
  };

  const handleEditSave = (id) => {
    const trimmed = editName.trim();
    if (!trimmed) return;

    const exists = people.some(
      (p) => p.id !== id && p.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) {
      alert('That name already exists!');
      return;
    }

    setPeople((ps) =>
      ps.map((p) => (p.id === id ? { ...p, name: trimmed } : p))
    );
    setEditingId(null);
    setEditName('');
  };

  // 🔍 Search filter
  const filtered = people.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // 🏆 Sort by likes (optional toggle)
  const sorted = sortByLikes
    ? [...filtered].sort((a, b) => b.likes - a.likes)
    : filtered;

  return (
    <div className={`min-vh-100 fade-in ${darkMode ? 'dark' : ''}`}>
      {/* 🌗 Navbar */}
      <Navbar
        bg={darkMode ? 'dark' : 'primary'}
        data-bs-theme={darkMode ? 'dark' : 'light'}
        className="px-3"
      >
        <Navbar.Brand className="text-white fw-bold">Profiles App</Navbar.Brand>
        <div className="ms-auto d-flex align-items-center">
          <Form.Check
            type="switch"
            id="darkModeSwitch"
            label={darkMode ? '🌙 Dark' : '☀️ Light'}
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            className="text-white"
          />
        </div>
      </Navbar>

      <Container className="py-4">
        {/* 🔍 Search & Sort */}
        <Row className="justify-content-center mb-4">
          <Col xs={10} md={6} lg={4} className="mb-2">
            <Form.Control
              type="text"
              placeholder="Search profiles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Col>
          <Col xs="auto">
            <Button
              variant={sortByLikes ? 'secondary' : 'outline-secondary'}
              onClick={() => setSortByLikes(!sortByLikes)}
            >
              🏆 Sort by Likes
            </Button>
          </Col>
        </Row>

        {/* ➕ Add Form */}
        <Form className="mb-4" onSubmit={handleAdd}>
          <Row className="justify-content-center">
            <Col xs={8} md={6} lg={4}>
              <Form.Control
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                isInvalid={!!error}
              />
              <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
            </Col>
            <Col xs="auto">
              <Button type="submit" variant="success">
                ➕ Add
              </Button>
            </Col>
          </Row>
        </Form>

        {/* 🧑 Profiles */}
        <Row xs={1} md={2} lg={3}>
          {sorted.map((p) => (
            <Col key={p.id}>
              <Card
                className={`mb-3 shadow-sm ${
                  darkMode ? 'bg-secondary text-white' : ''
                }`}
              >
                <Card.Body className="text-center">
                  {editingId === p.id ? (
                    <>
                      <Form.Control
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="mb-2"
                      />
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => handleEditSave(p.id)}
                        className="me-2"
                      >
                        💾 Save
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setEditingId(null)}
                      >
                        ✖ Cancel
                      </Button>
                    </>
                  ) : (
                    <>
                      <Card.Title className="h5 mb-2">{p.name}</Card.Title>
                      <Card.Text>Likes: {p.likes}</Card.Text>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleLike(p.id)}
                        className="me-2"
                      >
                        👍 Like
                      </Button>
                      <Button
                        variant="warning"
                        size="sm"
                        onClick={() => handleEditStart(p.id, p.name)}
                        className="me-2"
                      >
                        ✏ Edit
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(p.id)}
                      >
                        🗑 Delete
                      </Button>
                    </>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {people.length === 0 && (
          <Alert variant="info" className="text-center">
            No profiles yet.
          </Alert>
        )}
      </Container>
    </div>
  );
}
