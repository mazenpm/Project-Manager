import React, { useState, useRef } from 'react'
import { useProjectContext } from '../contexts/ProjectContext'
import { useNotification } from '../contexts/NotificationContext'
import { 
  Download, 
  Upload, 
  Trash2, 
  Database, 
  AlertTriangle,

  Info
} from 'lucide-react'

const Settings: React.FC = () => {
  const { state, exportData, importData } = useProjectContext()
  const { addNotification } = useNotification()
  const [importText, setImportText] = useState('')
  const [showImportModal, setShowImportModal] = useState(false)
  const [showClearModal, setShowClearModal] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleExport = () => {
    try {
      exportData()
      addNotification({
        type: 'success',
        title: 'Export Successful',
        message: 'Your data has been exported successfully.'
      })
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Export Failed',
        message: 'Failed to export data. Please try again.'
      })
    }
  }

  const handleImportFromText = () => {
    if (!importText.trim()) {
      addNotification({
        type: 'warning',
        title: 'No Data',
        message: 'Please enter data to import.'
      })
      return
    }

    const success = importData(importText)
    if (success) {
      addNotification({
        type: 'success',
        title: 'Import Successful',
        message: 'Your data has been imported successfully.'
      })
      setShowImportModal(false)
      setImportText('')
    } else {
      addNotification({
        type: 'error',
        title: 'Import Failed',
        message: 'Invalid data format. Please check your data and try again.'
      })
    }
  }

  const handleFileImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string
        const success = importData(content)
        if (success) {
          addNotification({
            type: 'success',
            title: 'Import Successful',
            message: 'Your data has been imported successfully.'
          })
        } else {
          addNotification({
            type: 'error',
            title: 'Import Failed',
            message: 'Invalid file format. Please check your file and try again.'
          })
        }
      } catch (error) {
        addNotification({
          type: 'error',
          title: 'Import Failed',
          message: 'Failed to read file. Please try again.'
        })
      }
    }
    reader.readAsText(file)
    
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleClearData = () => {
    try {
      localStorage.removeItem('projectManagerData')
      window.location.reload()
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Clear Failed',
        message: 'Failed to clear data. Please try again.'
      })
    }
  }

  const stats = {
    projects: state.projects.length,
    tasks: state.tasks.length,
    lastSync: state.lastSync ? new Date(state.lastSync).toLocaleString() : 'Never'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600">Manage your application settings and data</p>
      </div>

      {/* Data Statistics */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Database className="h-5 w-5 mr-2 text-blue-600" />
          Data Statistics
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{stats.projects}</div>
            <div className="text-sm text-blue-600">Projects</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{stats.tasks}</div>
            <div className="text-sm text-green-600">Tasks</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-sm text-purple-600">Last Sync</div>
            <div className="text-xs text-purple-600 mt-1">{stats.lastSync}</div>
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Export Data */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Data</h3>
          <p className="text-sm text-gray-600 mb-4">
            Export your projects and tasks to a JSON file for backup or transfer.
          </p>
          <button
            onClick={handleExport}
            className="btn-primary flex items-center w-full justify-center"
          >
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </button>
        </div>

        {/* Import Data */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Import Data</h3>
          <p className="text-sm text-gray-600 mb-4">
            Import projects and tasks from a JSON file or paste data directly.
          </p>
          <div className="space-y-3">
            <button
              onClick={() => setShowImportModal(true)}
              className="btn-secondary flex items-center w-full justify-center"
            >
              <Upload className="h-4 w-4 mr-2" />
              Import from Text
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="btn-secondary flex items-center w-full justify-center"
            >
              <Upload className="h-4 w-4 mr-2" />
              Import from File
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleFileImport}
              className="hidden"
            />
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="card border-red-200 bg-red-50">
        <h3 className="text-lg font-semibold text-red-900 mb-4 flex items-center">
          <AlertTriangle className="h-5 w-5 mr-2" />
          Danger Zone
        </h3>
        <p className="text-sm text-red-700 mb-4">
          These actions cannot be undone. Please be careful.
        </p>
        <button
          onClick={() => setShowClearModal(true)}
          className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        >
          <Trash2 className="h-4 w-4 mr-2 inline" />
          Clear All Data
        </button>
      </div>

      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setShowImportModal(false)} />
            
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mt-3 text-center sm:mt-0 sm:text-left w-full">
                    <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Import Data</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">JSON Data</label>
                        <textarea
                          value={importText}
                          onChange={(e) => setImportText(e.target.value)}
                          rows={8}
                          className="input-field mt-1 font-mono text-sm"
                          placeholder="Paste your JSON data here..."
                        />
                      </div>
                      
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex">
                          <Info className="h-5 w-5 text-blue-400 mr-2 mt-0.5" />
                          <div className="text-sm text-blue-700">
                            <p className="font-medium">Note:</p>
                            <p>This will replace all existing data. Make sure to export your current data first.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  onClick={handleImportFromText}
                  className="btn-primary w-full sm:w-auto sm:ml-3"
                >
                  Import Data
                </button>
                <button
                  type="button"
                  onClick={() => setShowImportModal(false)}
                  className="btn-secondary w-full sm:w-auto mt-3 sm:mt-0"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Clear Data Confirmation Modal */}
      {showClearModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setShowClearModal(false)} />
            
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
                    <AlertTriangle className="h-6 w-6 text-red-600" />
                  </div>
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Clear All Data</h3>
                    <div className="mt-2">
                      <p className="text-sm text-gray-500">
                        Are you sure you want to clear all projects and tasks? This action cannot be undone.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  onClick={handleClearData}
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Clear All Data
                </button>
                <button
                  type="button"
                  onClick={() => setShowClearModal(false)}
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Settings
