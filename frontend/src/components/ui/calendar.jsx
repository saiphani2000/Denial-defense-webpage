import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

/**
 * Placeholder calendar UI. Install react-day-picker when date picking is needed.
 */
function Calendar({ className, ...props }) {
  return (
    <div
      role="group"
      aria-label="Calendar placeholder"
      className={cn("rounded-md border border-border p-6 text-sm text-muted-foreground", className)}
      {...props}
    >
      <div className="flex items-center justify-between">
        <button
          type="button"
          className={cn(buttonVariants({ variant: "outline" }), "h-7 w-7 bg-transparent p-0")}
          aria-label="Previous month"
          disabled
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span>Calendar unavailable</span>
        <button
          type="button"
          className={cn(buttonVariants({ variant: "outline" }), "h-7 w-7 bg-transparent p-0")}
          aria-label="Next month"
          disabled
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
