import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import OtpLoginPage from './pages/OtpLoginPage'
import WebInputsPage from './pages/WebInputsPage'
import FormValidationPage from './pages/FormValidationPage'
import CheckboxesPage from './pages/CheckboxesPage'
import RadioButtonsPage from './pages/RadioButtonsPage'
import DropdownPage from './pages/DropdownPage'
import AutocompletePage from './pages/AutocompletePage'
import DynamicTablePage from './pages/DynamicTablePage'
import DynamicLoadingPage from './pages/DynamicLoadingPage'
import DynamicControlsPage from './pages/DynamicControlsPage'
import AddRemoveElementsPage from './pages/AddRemoveElementsPage'
import NotificationPage from './pages/NotificationPage'
import DragDropPage from './pages/DragDropPage'
import SliderPage from './pages/SliderPage'
import HoversPage from './pages/HoversPage'
import KeyPressesPage from './pages/KeyPressesPage'
import ContextMenuPage from './pages/ContextMenuPage'
import InfiniteScrollPage from './pages/InfiniteScrollPage'
import FileUploadPage from './pages/FileUploadPage'
import FileDownloadPage from './pages/FileDownloadPage'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container page-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* Auth */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/otp-login" element={<OtpLoginPage />} />
          {/* Forms */}
          <Route path="/inputs" element={<WebInputsPage />} />
          <Route path="/form-validation" element={<FormValidationPage />} />
          <Route path="/checkboxes" element={<CheckboxesPage />} />
          <Route path="/radio-buttons" element={<RadioButtonsPage />} />
          <Route path="/dropdown" element={<DropdownPage />} />
          <Route path="/autocomplete" element={<AutocompletePage />} />
          {/* Dynamic */}
          <Route path="/dynamic-table" element={<DynamicTablePage />} />
          <Route path="/dynamic-loading" element={<DynamicLoadingPage />} />
          <Route path="/dynamic-controls" element={<DynamicControlsPage />} />
          <Route path="/add-remove-elements" element={<AddRemoveElementsPage />} />
          <Route path="/notification-message" element={<NotificationPage />} />
          {/* Advanced UI */}
          <Route path="/drag-and-drop" element={<DragDropPage />} />
          <Route path="/horizontal-slider" element={<SliderPage />} />
          <Route path="/hovers" element={<HoversPage />} />
          <Route path="/key-presses" element={<KeyPressesPage />} />
          <Route path="/context-menu" element={<ContextMenuPage />} />
          <Route path="/infinite-scroll" element={<InfiniteScrollPage />} />
          {/* Files */}
          <Route path="/upload" element={<FileUploadPage />} />
          <Route path="/download" element={<FileDownloadPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
