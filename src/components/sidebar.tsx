'use client'

import { motion } from 'framer-motion'
import { MessageSquarePlus, History, Settings, X } from 'lucide-react'
import { Button } from "@/components/ui/button"

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const sidebarVariants = {
  open: {
    x: 0,
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 40
    }
  },
  closed: {
    x: "-100%",
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 40
    }
  }
}

const overlayVariants = {
  open: {
    opacity: 1,
    transition: {
      duration: 0.2
    }
  },
  closed: {
    opacity: 0,
    transition: {
      duration: 0.2
    }
  }
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const menuItems = [
    { icon: MessageSquarePlus, label: 'New Chat', active: true },
    { icon: History, label: 'History', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ]

  return (
    <>
      {/* Mobile overlay */}
      <motion.div
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        variants={overlayVariants}
        className="fixed inset-0 z-40 bg-black/50 md:hidden"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <motion.aside
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        variants={sidebarVariants}
        className="fixed left-0 top-0 z-50 h-full w-64 bg-background border-r border-border md:static md:translate-x-0"
      >
        <div className="flex flex-col h-full pt-16 md:pt-16">
          {/* Close button for mobile */}
          <div className="flex justify-end p-4 md:hidden">
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>
          
          <div className="flex-1 px-3 py-4">
            <nav className="space-y-2">
              {menuItems.map((item, index) => {
                const Icon = item.icon
                return (
                  <Button
                    key={index}
                    variant={item.active ? "secondary" : "ghost"}
                    className="w-full justify-start"
                  >
                    <Icon className="mr-3 h-4 w-4" />
                    {item.label}
                  </Button>
                )
              })}
            </nav>
            
            {/* Chat History */}
            <div className="mt-8">
              <div className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Recent Chats
              </div>
              <div className="space-y-1 mt-2">
                {['Chat about React', 'Help with CSS', 'JavaScript question'].map((chat, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className="w-full justify-start text-sm font-normal h-8 px-3"
                  >
                    <span className="truncate">{chat}</span>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  )
}