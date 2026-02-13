import { useState } from 'react'

function DeleteTask(id) {
  const [deleteStatus, setDeleteStatus] = useState(null)
  const deleteTaskHandler = async () => {
    const response = await fetch(`http://localhost:4000/deleteTask?id=${id.id}`, {
        method: 'DELETE'
      });
    const httpResponse = await response
    if (httpResponse.ok) {
      setDeleteStatus(true)
    }
  }

  if(deleteStatus) {
    return (
      <div class="govuk-panel govuk-panel--confirmation">
        <h1 class="govuk-panel__title">
          Task Deleted
        </h1>
        <div class="govuk-panel__body">
          Your task with ID: <br/><strong>{id.id}</strong> has been deleted.
        </div>
      </div>
    )
  }
  return (
    <div>
      <label class="govuk-label" for="deleteTask">
            If you would like to delete this task, please use the button below.
      </label>
      <button onClick={deleteTaskHandler} id="deleteTask" class="govuk-button" data-module="govuk-button">
          Delete
      </button>
    </div>
  )
}

export default DeleteTask