'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Sidebar } from '@/components/sidebar'
import { Chat } from '@/components/chat'

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const closeSidebar = () => {
    setSidebarOpen(false)
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      <Navbar onMenuClick={toggleSidebar} />
      
      <div className="flex flex-1 pt-16 overflow-hidden">
        {/* Desktop sidebar */}
        <div className={`hidden md:block transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-64'}`}>
          <Sidebar isOpen={true} onClose={closeSidebar} />
        </div>
        
        {/* Mobile sidebar */}
        <div className="md:hidden">
          <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
        </div>
        
        {/* Main chat area */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <Chat />
        </main>
      </div>
    </div>
  )
}
