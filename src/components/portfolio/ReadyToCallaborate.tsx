import { ChevronRight } from 'lucide-react'
import { Button } from '../ui/button'
import { cn } from '@/lib/utils'

interface ReadyToCollaborateProps {
  className?: string
}

export const ReadyToCollaborate = ({ className }: ReadyToCollaborateProps) => {
  return (
    <div className={cn('text-center mb-12', className)}>
      <h2 className="text-2xl font-bold text-orange-400 mb-4">Ready to collaborate?</h2>
      <p className="mb-6">Let&apos;s build something amazing together</p>
      <div className="flex justify-center gap-4">
        <Button className="bg-orange-500 hover:bg-orange-600 text-black font-semibold">
          View My Work
          <ChevronRight size={16} className="ml-2" />
        </Button>
        <Button
          variant="outline"
          className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black bg-transparent"
        >
          Get In Touch
        </Button>
      </div>
    </div>
  )
}
