import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import MenuDetail from './pages/MenuDetail'
import { menuItems } from './menu'
import About from './pages/About'
import Help from './pages/Help'
import Status from './pages/Status'
import NotFound from './pages/NotFound'
import Company from './pages/Company'
import Contact from './pages/Contact'
import { posts } from './posts'
import Blog, { Article } from './pages/Blog'
import AdminLayout from './pages/admin/AdminLayout'
import Login from './pages/admin/Login'
import Dashboard from './pages/admin/Dashboard'
import BlogEditor from './pages/admin/BlogEditor'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/lp-admin" element={<AdminLayout />}>
        <Route index element={<Login />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="blog" element={<BlogEditor />} />
      </Route>
      <Route path="*" element={<PublicSite />} />
    </Routes>
  )
}

function PublicSite() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [pathname, hash])

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('reveal')
        observer.unobserve(entry.target)
      }
    })
    const elements = document.querySelectorAll('#news, #story > *, #menu > h2, #menu .lists > div, #visit .wrap')
    elements.forEach(element => observer.observe(element))
    return () => {
      observer.disconnect()
      elements.forEach(element => element.classList.remove('reveal'))
    }
  }, [pathname])
  const [status, setStatus] = useState('確認中')
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<{ time: Date; duration: number | null }>()

  useEffect(() => {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 8000)
    let active = true

    async function checkConnection() {
      const start = performance.now()
      let connected: boolean
      try {
        const response = await fetch(import.meta.env.VITE_API_URL || 'http://127.0.0.1:3000', {
          signal: controller.signal,
          cache: 'no-store',
        })
        connected = response.ok && (await response.json()).status === 'ok'
      } catch {
        connected = false
      } finally {
        clearTimeout(timeout)
      }
      if (!active) return
      setStatus(connected ? '接続済み' : '未接続')
      setResult({
        time: new Date(),
        duration: connected ? Math.round(performance.now() - start) : null,
      })
    }

    checkConnection()
    return () => {
      active = false
      clearTimeout(timeout)
      controller.abort()
    }
  }, [attempt])

  function retry() {
    setStatus('確認中')
    setResult(undefined)
    setAttempt(value => value + 1)
  }

  return (
    <>
      <Header key={pathname} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {menuItems.map(item => (
            <Route key={item.slug} path={'/menu/' + item.slug} element={<MenuDetail item={item} />} />
          ))}
          <Route path="/company" element={<Company />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          {posts.map(post => (
            <Route key={post.slug} path={'/blog/' + post.slug} element={<Article post={post} />} />
          ))}
          <Route path="/about" element={<About />} />
          <Route path="/status" element={<Status status={status} result={result} onRetry={retry} />} />
          <Route path="/help" element={<Help />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App





