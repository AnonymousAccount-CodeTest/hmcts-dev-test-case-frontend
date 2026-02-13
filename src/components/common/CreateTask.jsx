import { useState } from 'react'
import TaskSummary from './TaskSummary.jsx'

function CreateTaskContent() {
  return (
    <main class="govuk-main-wrapper app-main-class" id="main-content">
      <h1 class="govuk-heading-xl">Create a Task</h1>
      <p class="govuk-body">From this page you can create a new task. Please complete the form below.</p>
      <CreateTask />
    </main>
  )
}

function CreateTask () {
  const updateFormData = (data) => {
    const {name, value} = data.target
    setFormData(item => ({...item, [name]: value}))
  }
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: '',
    dueDateDay: null,
    dueDateMonth: null,
    dueDateYear: null
  })
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  async function createTaskHandler (event) {
    event.preventDefault()
    const response = await fetch('http://localhost:4000/createTask', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      title: formData.title,
      description: formData.description,
      status: formData.status,
      dueDatetime: `${formData.dueDateYear}-${formData.dueDateMonth}-${formData.dueDateDay}T00:00:00`
    })
  });
    const result = await response.json()
    if (response.ok) {
      setData(result)
      setError(null)
    } else {
      setData(null)
      setError(result)
    }
  }
  if(data != null) {
    return (
      <div>
        <div class="govuk-panel govuk-panel--confirmation">
          <h1 class="govuk-panel__title">
            Task Successfully Created
          </h1>
          <div class="govuk-panel__body">
            Your task id is:<br/><strong>{data.id}</strong>
          </div>
        </div>
        <TaskSummary data={data} />
    </div>
   )
  }

  return (
    <form onSubmit={createTaskHandler}>
      <fieldset class="govuk-fieldset">
        <legend class="govuk-fieldset__legend govuk-fieldset__legend--l">
          <h1 class="govuk-fieldset__heading">
            Enter your task details
          </h1>
        </legend>
        <div class="govuk-form-group">
          <label class="govuk-label" for="title">
            Title
          </label>
          <input class="govuk-input" id="title" name="title" type="text" value={formData.title} onChange={updateFormData} required/>
        </div>
        <div class="govuk-form-group">
          <label class="govuk-label" for="description">
            Description (Optional)
          </label>
          <input class="govuk-input" id="description" name="description" type="text" value={formData.description} onChange={updateFormData} />
        </div>
        <div class="govuk-form-group">
          <label class="govuk-label" for="status">
            Status
          </label>
          <input class="govuk-input govuk-!-width-two-thirds" id="status" name="status" type="text" value={formData.status} onChange={updateFormData} required/>
        </div>
        <div class="govuk-form-group">
          <label class="govuk-label" for="dueDate">
            Due Date
          </label>
          <div class="govuk-date-input" id="dueDate">
            <div class="govuk-date-input__item">
              <div class="govuk-form-group">
                <label class="govuk-label govuk-date-input__label" for="dueDateDay">
                  Day
                </label>
                <input class="govuk-input govuk-date-input__input govuk-input--width-2" id="dueDateDay" name="dueDateDay" type="text" inputmode="numeric" value={formData.dueDateDay} onChange={updateFormData} pattern="\d{2}" title="Please enter a 2-digit number e.g. 01" required/>
              </div>
            </div>
            <div class="govuk-date-input__item">
              <div class="govuk-form-group">
                <label class="govuk-label govuk-date-input__label" for="dueDateMonth">
                  Month
                </label>
                <input class="govuk-input govuk-date-input__input govuk-input--width-2" id="dueDateMonth" name="dueDateMonth" type="text" inputmode="numeric" value={formData.dueDateMonth} onChange={updateFormData} pattern="\d{2}" title="Please enter a 2-digit number e.g. 01" required/>
              </div>
            </div>
            <div class="govuk-date-input__item">
              <div class="govuk-form-group">
                <label class="govuk-label govuk-date-input__label" for="dueDateYear">
                  Year
                </label>
                <input class="govuk-input govuk-date-input__input govuk-input--width-4" id="dueDateYear" name="dueDateYear" type="text" inputmode="numeric" value={formData.dueDateYear} onChange={updateFormData} pattern="\d{4}" title="Please enter a 4-digit number e.g. 2026" required/>
              </div>
            </div>
          </div>
        </div>
      </fieldset>
      <button type="submit" class="govuk-button" data-module="govuk-button">
        Create
      </button>
    </form>
  )
}

export default CreateTaskContent