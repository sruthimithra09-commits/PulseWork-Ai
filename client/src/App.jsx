import { useState } from 'react'
import './App.css'

function App() {
  const [active, setActive] = useState('Overview')
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Complete project documentation', category: 'Development', status: 'In Progress' },
    { id: 2, title: 'Prepare presentation', category: 'Design', status: 'Pending' },
    { id: 3, title: 'Review team progress', category: 'Meeting', status: 'Completed' },
    { id: 4, title: 'Update project dashboard', category: 'Development', status: 'Pending' },
  ])
  const [newTask, setNewTask] = useState('')

  const completed = tasks.filter(task => task.status === 'Completed').length
  const pending = tasks.filter(task => task.status === 'Pending').length
  const progress = tasks.filter(task => task.status === 'In Progress').length

  const addTask = (e) => {
    e.preventDefault()
    if (!newTask.trim()) return

    setTasks([...tasks, {
      id: Date.now(),
      title: newTask,
      category: 'General',
      status: 'Pending'
    }])
    setNewTask('')
  }

  const updateStatus = (id) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, status: task.status === 'Pending' ? 'In Progress' : task.status === 'In Progress' ? 'Completed' : 'Pending' }
        : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const menu = ['Overview', 'My Tasks', 'Projects', 'Analytics', 'Settings']

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">P</div>
          <span>Pulse<span className="brand-light">Works</span></span>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav>
          {menu.map(item => (
            <button
              key={item}
              className={`nav-item ${active === item ? 'active' : ''}`}
              onClick={() => setActive(item)}
            >
              <span>{{
                Overview: '◫',
                'My Tasks': '✓',
                Projects: '▦',
                Analytics: '▥',
                Settings: '⚙'
              }[item]}</span>
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon">✦</div>
            <h3>Stay productive!</h3>
            <p>Keep your goals moving forward.</p>
          </div>
          <div className="user-profile">
            <div className="avatar">M</div>
            <div>
              <strong>Mithra</strong>
              <small>Workspace Member</small>
            </div>
            <span className="profile-more">•••</span>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> {active}</div>
          <div className="top-actions">
            <button className="icon-button">⌕</button>
            <button className="icon-button">♧</button>
            <div className="avatar small">M</div>
          </div>
        </header>

        <section className="content">
          <div className="welcome-row">
            <div>
              <p className="eyebrow">YOUR WORKSPACE</p>
              <h1>{active === 'Overview' ? 'Good to see you, Mithra!' : active}</h1>
              <p className="subtitle">Here's what's happening with your workspace today.</p>
            </div>
            <div className="date-pill">✦ &nbsp; Your productivity space</div>
          </div>

          {active === 'Overview' || active === 'Analytics' ? (
            <>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-top"><span>Total Tasks</span><span className="stat-icon purple">▤</span></div>
                  <h2>{tasks.length}</h2>
                  <p>Tasks in your workspace</p>
                </div>
                <div className="stat-card">
                  <div className="stat-top"><span>Completed</span><span className="stat-icon green">✓</span></div>
                  <h2>{completed}</h2>
                  <p>Successfully completed</p>
                </div>
                <div className="stat-card">
                  <div className="stat-top"><span>In Progress</span><span className="stat-icon orange">◷</span></div>
                  <h2>{progress}</h2>
                  <p>Currently working on</p>
                </div>
                <div className="stat-card">
                  <div className="stat-top"><span>Pending</span><span className="stat-icon blue">◉</span></div>
                  <h2>{pending}</h2>
                  <p>Waiting to get started</p>
                </div>
              </div>

              <div className="dashboard-grid">
                <section className="panel task-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>{active === 'Analytics' ? 'Task Analytics' : 'Recent Tasks'}</h2>
                      <p>Manage and track your daily activities</p>
                    </div>
                    <button className="view-button" onClick={() => setActive('My Tasks')}>View all →</button>
                  </div>

                  <form className="task-form" onSubmit={addTask}>
                    <input
                      value={newTask}
                      onChange={e => setNewTask(e.target.value)}
                      placeholder="Add a new task..."
                    />
                    <button type="submit">+ Add Task</button>
                  </form>

                  <div className="task-list">
                    {tasks.map(task => (
                      <div className="task-row" key={task.id}>
                        <div className="task-check" onClick={() => updateStatus(task.id)}>
                          {task.status === 'Completed' ? '✓' : ''}
                        </div>
                        <div className="task-info">
                          <strong className={task.status === 'Completed' ? 'done' : ''}>{task.title}</strong>
                          <small>{task.category}</small>
                        </div>
                        <button
                          className={`status ${task.status.toLowerCase().replace(' ', '-')}`}
                          onClick={() => updateStatus(task.id)}
                        >
                          {task.status}
                        </button>
                        <button className="delete-button" onClick={() => deleteTask(task.id)}>×</button>
                      </div>
                    ))}
                    {tasks.length === 0 && <p className="empty">No tasks yet. Add your first task!</p>}
                  </div>
                </section>

                <section className="panel progress-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Productivity</h2>
                      <p>Your task completion overview</p>
                    </div>
                  </div>
                  <div className="progress-circle" style={{ '--progress': `${tasks.length ? completed / tasks.length * 100 : 0}%` }}>
                    <div>
                      <strong>{tasks.length ? Math.round(completed / tasks.length * 100) : 0}%</strong>
                      <span>Completed</span>
                    </div>
                  </div>
                  <div className="legend">
                    <p><span className="dot green-dot"></span> Completed <strong>{completed}</strong></p>
                    <p><span className="dot orange-dot"></span> In Progress <strong>{progress}</strong></p>
                    <p><span className="dot blue-dot"></span> Pending <strong>{pending}</strong></p>
                  </div>
                </section>
              </div>
            </>
          ) : active === 'My Tasks' ? (
            <section className="panel full-panel">
              <h2>All Tasks</h2>
              <p>Keep track of everything you need to do.</p>
              <form className="task-form" onSubmit={addTask}>
                <input value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="Enter a new task..." />
                <button type="submit">+ Add Task</button>
              </form>
              {tasks.map(task => (
                <div className="task-row" key={task.id}>
                  <div className="task-info">
                    <strong>{task.title}</strong>
                    <small>{task.category}</small>
                  </div>
                  <button className={`status ${task.status.toLowerCase().replace(' ', '-')}`} onClick={() => updateStatus(task.id)}>{task.status}</button>
                  <button className="delete-button" onClick={() => deleteTask(task.id)}>×</button>
                </div>
              ))}
            </section>
          ) : (
            <section className="panel placeholder-panel">
              <div className="placeholder-icon">✦</div>
              <h2>{active}</h2>
              <p>This workspace section is ready for the next development stage.</p>
              <button className="primary-button" onClick={() => setActive('Overview')}>Back to Overview</button>
            </section>
          )}

          <footer>© 2026 PulseWorks AI <span>Built for better productivity ✦</span></footer>
        </section>
      </main>
    </div>
  )
}

export default App