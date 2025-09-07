'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Sidebar } from '@/components/sidebar'
import { Chat } from '@/components/chat'
import { DocumentUpload } from '@/components/upload'

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentView, setCurrentView] = useState<'chat' | 'upload'>('chat')

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const closeSidebar = () => {
    setSidebarOpen(false)
  }

  const handleViewChange = (view: 'chat' | 'upload') => {
    setCurrentView(view)
    // Close sidebar on mobile when changing views
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setSidebarOpen(false)
    }
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      <Navbar onMenuClick={toggleSidebar} />
      
      <div className="flex flex-1 pt-16 overflow-hidden">
        {/* Desktop sidebar */}
        <div className={`hidden md:block transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-64'}`}>
          <Sidebar 
            isOpen={true} 
            onClose={closeSidebar} 
            currentView={currentView}
            onViewChange={handleViewChange}
          />
        </div>
        
        {/* Mobile sidebar */}
        <div className="md:hidden">
          <Sidebar 
            isOpen={sidebarOpen} 
            onClose={closeSidebar}
            currentView={currentView}
            onViewChange={handleViewChange}
          />
        </div>
        
        {/* Main content area */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {currentView === 'chat' ? <Chat /> : <DocumentUpload />}
        </main>
      </div>
    </div>
  )
}
