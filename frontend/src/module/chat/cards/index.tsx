import type { ProcessMessageResponse } from "@/api/ai"

import { CreateCard } from "./CreateCard"
import { DeleteCard } from "./DeleteCard"
import { UpdateCard } from "./UpdateCard"

interface TaskActionConfirmationProps {
  data: ProcessMessageResponse
  text?: string
}

const TaskActionConfirmation: React.FC<TaskActionConfirmationProps> = (
  props
) => {
  const { data, text } = props

  const { action, task, extractedInfo, existingTask } = data
  const targetTask = task || existingTask

  return (
    <div className="space-y-3 text-sm">
      {text && <p className="text-base">{text}</p>}

      {action === "confirm_create" && extractedInfo && (
        <CreateCard extractedInfo={extractedInfo} />
      )}

      {action === "confirm_update" && targetTask && extractedInfo && (
        <UpdateCard targetTask={targetTask} extractedInfo={extractedInfo} />
      )}

      {action === "confirm_delete" && targetTask && (
        <DeleteCard targetTask={targetTask} />
      )}

      {action === "fetch" && targetTask && (
        <div className="mt-2 rounded-md border bg-background p-3 text-sm shadow-sm">
          <span className="mb-1 block text-xs font-medium tracking-wider text-primary uppercase">
            Found Task
          </span>
          <p className="font-semibold">{targetTask.title}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Status: {targetTask.status}
          </p>
          {targetTask.description && (
            <p className="mt-1">{targetTask.description}</p>
          )}
          {targetTask.dueDate && (
            <p className="mt-1 text-xs text-muted-foreground">
              Due: {new Date(targetTask.dueDate).toLocaleDateString()}
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export default TaskActionConfirmation
