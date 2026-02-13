import { useState } from 'react'
import DeleteTask from './DeleteTask.jsx'

function TaskSummary(data) {
  const [taskData, setTaskData] = useState(data.data)
  const [updating, setUpdating] = useState(null)
  const [error, setError] = useState(null)
  const [newStatus, setNewStatus] = useState(data.data.status)
  const updateTaskHandler = () => {
    setUpdating(true)
    return
  }
  
  async function saveUpdateTaskHandler () {
    const response = await fetch(`http://localhost:4000/updateTaskStatus?id=${taskData.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      status: newStatus
    })
  });
    const result = await response.json()
    if (response.ok) {
      setUpdating(null)
      setError(null)
      setTaskData(result)
    } else {
      setError(result)
    }
  }
  const cancelUpdateTaskHandler = () => {
    setUpdating(null)
  }
  return (
    <div>
      <dl class="govuk-summary-list">
        <div class="govuk-summary-list__row">
          <dt class="govuk-summary-list__key">
            ID
          </dt>
          <dd class="govuk-summary-list__value">
            {taskData.id}
          </dd>
        </div>
        <div class="govuk-summary-list__row">
          <dt class="govuk-summary-list__key">
            Title
          </dt>
          <dd class="govuk-summary-list__value">
            {taskData.title}
          </dd>
        </div>
        <div class="govuk-summary-list__row">
          <dt class="govuk-summary-list__key">
            Description
          </dt>
          <dd class="govuk-summary-list__value">
            {taskData.description}
          </dd>
        </div>
        <div class="govuk-summary-list__row">
          {updating!=null ? (
            <div>
              <dt class="govuk-summary-list__key">
                Status
              </dt>
              <dd class="govuk-summary-list__value">
                <input class="govuk-input" id="status" name="status" type="text" title="status" value={newStatus.status} onChange={(data) => setNewStatus(data.target.value)} />
              </dd>
            </div>
          ): (
          <div>
            <dt class="govuk-summary-list__key">
              Status
            </dt>
            <dd class="govuk-summary-list__value">
              {taskData.status}
            </dd>
          </div>
          )}

          <dd class="govuk-summary-list__actions">
          {updating!=null ? (
            <div>
              <button onClick={cancelUpdateTaskHandler} id="cancelUpdateTask" class="govuk-button" data-module="govuk-button">
                Cancel Changes
              </button>
              <button onClick={saveUpdateTaskHandler} id="saveUpdateTask" class="govuk-button" data-module="govuk-button">
                Save Changes
              </button>
            </div>
          ) : (
            <button onClick={updateTaskHandler} id="updateTask" class="govuk-button" data-module="govuk-button">
              Change
            </button>
          )}
          </dd>
        </div>
        <div class="govuk-summary-list__row">
          <dt class="govuk-summary-list__key">
            Due Date
          </dt>
          <dd class="govuk-summary-list__value">
            {data.data.dueDatetime}
          </dd>
        </div>
      </dl>
      <DeleteTask id={data.data.id}/>
    </div>
  )
}

export default TaskSummary