const EmptyChat = () => {
  return (
    <div className="mt-10 text-center text-muted-foreground">
      <p className="mb-2 font-medium text-foreground">
        How can I help you today?
      </p>
      <p className="text-sm">Try asking things like:</p>
      <ul className="mt-2 space-y-1 text-sm">
        <li>"Create a task for the weekly sync on Friday"</li>
        <li>"Delete the old bug report task"</li>
        <li>"Mark the quarterly review task as completed"</li>
      </ul>
    </div>
  )
}

export default EmptyChat
