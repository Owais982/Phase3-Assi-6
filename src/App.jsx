import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Settings, 
  ChevronRight, 
  Moon, 
  Sun, 
  Box, 
  Layout, 
  Layers 
} from 'lucide-react';
import Button from './components/Button/Button';
import Card from './components/Card/Card';
import Modal from './components/Modal/Modal';
import './App.css';

function App() {
  const [theme, setTheme] = useState('light');
  const [showModal, setShowModal] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);

  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Scroll Spy Logic
  useEffect(() => {
    const sections = ['overview', 'buttons', 'cards', 'modals'];
    const observerOptions = {
      root: null,
      rootMargin: '-10% 0px -80% 0px', // Trigger when section is at the top
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const handleAsyncAction = () => {
    setLoadingAction(true);
    setTimeout(() => setLoadingAction(false), 2000);
  };

  return (
    <div className="app-layout">
      {/* Sidebar Navigation */}
      <aside className="app-sidebar">
        <div className="logo">
          <Layers className="text-brand" />
          <span>Horizon UI</span>
        </div>
        <nav className="nav-menu">
          <a 
            href="#overview" 
            className={activeSection === 'overview' ? 'active' : ''}
            onClick={() => setActiveSection('overview')}
          >
            <Layout size={18} /> Overview
          </a>
          <a 
            href="#buttons" 
            className={activeSection === 'buttons' ? 'active' : ''}
            onClick={() => setActiveSection('buttons')}
          >
            <Box size={18} /> Buttons
          </a>
          <a 
            href="#cards" 
            className={activeSection === 'cards' ? 'active' : ''}
            onClick={() => setActiveSection('cards')}
          >
            <Layers size={18} /> Cards
          </a>
          <a 
            href="#modals" 
            className={activeSection === 'modals' ? 'active' : ''}
            onClick={() => setActiveSection('modals')}
          >
            <Settings size={18} /> Modals
          </a>
        </nav>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="app-content">
        <header className="content-header" id="overview">
          <div>
            <h1>Component Library</h1>
            <p>Built with React, Framer Motion, and Lucide.</p>
          </div>
          <div className="header-actions">
            <Button variant="outline" icon={Settings}>Documentation</Button>
            <Button variant="primary" icon={Plus}>New Project</Button>
          </div>
        </header>

        {/* Buttons Section */}
        <section className="section" id="buttons">
          <h2 className="section-heading">Buttons</h2>
          <p className="section-desc">Interactive elements for actions, with support for variants, sizes, and loading states.</p>
          
          <div className="playground">
            <div className="playground-group">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger" icon={Trash2}>Delete</Button>
            </div>
            
            <div className="playground-group">
              <Button variant="primary" size="sm">Small</Button>
              <Button variant="primary" size="md">Medium</Button>
              <Button variant="primary" size="lg">Large Scale</Button>
            </div>

            <div className="playground-group">
              <Button 
                variant="primary" 
                loading={loadingAction} 
                onClick={handleAsyncAction}
              >
                {loadingAction ? 'Processing...' : 'Simulate Async Action'}
              </Button>
            </div>
          </div>
        </section>

        {/* Cards Section */}
        <section className="section" id="cards">
          <h2 className="section-heading">Cards</h2>
          <p className="section-desc">Flexible containers for grouping related content and actions.</p>
          
          <div className="card-wall">
            <Card 
              image="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
              caption="Architecture"
              title="Crystal Design Framework"
              description="An enterprise-grade system for high-performance applications."
              tag="Popular"
              avatar="https://i.pravatar.cc/150?u=1"
              footer={<Button variant="outline" size="sm" icon={ChevronRight}>Explore</Button>}
            />

            <Card 
              caption="Management"
              title="Agile Workflow Engine"
              description="Streamline your team interactions with real-time sync and feedback loops."
              avatar="https://i.pravatar.cc/150?u=2"
              onClick={() => alert('Card clicked!')}
            >
              <div className="card-stats">
                <div className="stat"><span>42</span><i>Tasks</i></div>
                <div className="stat"><span>12</span><i>Active</i></div>
              </div>
            </Card>
          </div>
        </section>

        {/* Modals Section */}
        <section className="section" id="modals">
          <h2 className="section-heading">Modals</h2>
          <p className="section-desc">Dialogs that focus user attention on critical tasks or information.</p>
          
          <div className="playground">
            <Button variant="primary" onClick={() => setShowModal(true)}>Open Demo Modal</Button>
          </div>
        </section>
      </main>

      {/* Demo Modal */}
      <Modal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        title="Project Configuration"
        description="Configure your workspace settings below."
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setShowModal(false)}>Save Changes</Button>
          </>
        }
      >
        <div className="settings-preview">
          <div className="setting-item">
            <label>Workspace Name</label>
            <input type="text" defaultValue="Horizon Enterprise" className="horizon-input" />
          </div>
          <div className="setting-item">
            <label>Privacy</label>
            <div className="radio-group">
              <label><input type="radio" name="privacy" defaultChecked /> Public</label>
              <label><input type="radio" name="privacy" /> Private</label>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default App;
