import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { useAppState } from './app/useAppState.js'
import { mockJobs } from './data/jobs'
import { accountRoles } from './constants/roles'
import AccountCreated from './Pages/auth/AccountCreated.jsx'
import BusinessProfile from './Pages/auth/BusinessProfile.jsx'
import BusinessProfileForm from './Pages/dashboard/BusinessProfileForm.jsx'
import WorkRadius from './Pages/dashboard/WorkRadius.jsx'
import HourlyEstimate from './Pages/dashboard/HourlyEstimate.jsx'
import ContractorLicenseUpload from './Pages/dashboard/ContractorLicenseUpload.jsx'
import ProfilePhoto from './Pages/dashboard/ProfilePhoto.jsx'
import WhyHireYou from './Pages/dashboard/WhyHireYou.jsx'
import AvailabilityIntro from './Pages/dashboard/AvailabilityIntro.jsx'
import AvailabilitySchedule from './Pages/dashboard/AvailabilitySchedule.jsx'
import TuesdayAvailabilityModal from './Pages/dashboard/TuesdayAvailabilityModal.jsx'
import MondayAvailabilityModal from './Pages/dashboard/MondayAvailabilityModal.jsx'
import PortfolioEmpty from './Pages/dashboard/PortfolioEmpty.jsx'
import PortfolioFilled from './Pages/dashboard/PortfolioFilled.jsx'
import CreatePassword from './Pages/auth/CreatePassword.jsx'
import EmailSignup from './Pages/auth/EmailSignup.jsx'
import LocationPermission from './Pages/auth/LocationPermission.jsx'
import NotificationPermission from './Pages/auth/NotificationPermission.jsx'
import OtpPlaceholder from './Pages/auth/OtpPlaceholder.jsx'
import OtpVerification from './Pages/auth/OtpVerification.jsx'
import Payment from './Pages/auth/Payment.jsx'
import PaymentDetails from './Pages/auth/PaymentDetails.jsx'
import PaymentFailed from './Pages/auth/PaymentFailed.jsx'
import RoleSelection from './Pages/auth/RoleSelection.jsx'
import SubscriptionConfirm from './Pages/auth/SubscriptionConfirm.jsx'
import SubscriptionPlan from './Pages/auth/SubscriptionPlan.jsx'
import Welcome from './Pages/auth/Welcome.jsx'
import {
  Chats,
  Contracts,
  EstimateSuccess,
  JobDetails,
  Jobs,
  Notifications,
} from './Pages/dashboard/DashboardExtras.jsx'
import {
  AccountSettings,
  Appointments,
  BlockList,
  BusinessDetails,
  BusinessProfileSettings,
  ChangeLanguageModal,
  ContactSupport,
  ContractorVerification,
  EditProfile,
  LegalPage,
  Subscriptions,
} from './Pages/dashboard/DashboardSettings.jsx'

const DevelopmentScreenNavigator = import.meta.env.DEV
  ? lazy(() => import('./Components/DevelopmentScreenNavigator.jsx'))
  : null

function App() {
  if (import.meta.env.DEV && new URLSearchParams(window.location.search).get('preview') === '1') {
    return (
      <Suspense fallback={null}>
        <DevelopmentScreenNavigator />
      </Suspense>
    )
  }

  return (
    <Routes>
      <Route path="/" element={<RoleRoute />} />
      <Route path="/welcome" element={<WelcomeRoute />} />
      <Route path="/location" element={<LocationRoute />} />
      <Route path="/notification" element={<NotificationRoute />} />
      <Route path="/signup" element={<SignupRoute />} />
      <Route path="/otp" element={<OtpPlaceholderRoute />} />
      <Route path="/otp/verify" element={<OtpVerificationRoute />} />
      <Route path="/password" element={<PasswordRoute />} />
      <Route path="/account-created" element={<AccountCreatedRoute />} />
      <Route path="/subscription" element={<SubscriptionPlanRoute />} />
      <Route path="/payment" element={<PaymentRoute />} />
      <Route path="/payment/details" element={<PaymentDetailsRoute />} />
      <Route path="/payment/failed" element={<PaymentFailedRoute />} />
      <Route path="/subscription/confirmed" element={<SubscriptionConfirmedRoute />} />
      <Route path="/user-home" element={<UserHomeRoute />} />
      <Route path="/onboarding/profile" element={<ContractorRoute><BusinessProfileRoute /></ContractorRoute>} />
      <Route path="/onboarding/profile/details" element={<ContractorRoute><BusinessProfileFormRoute /></ContractorRoute>} />
      <Route path="/onboarding/radius" element={<ContractorRoute><WorkRadiusRoute /></ContractorRoute>} />
      <Route path="/onboarding/rate" element={<ContractorRoute><HourlyEstimateRoute /></ContractorRoute>} />
      <Route path="/onboarding/license" element={<ContractorRoute><ContractorLicenseUploadRoute /></ContractorRoute>} />
      <Route path="/onboarding/photo" element={<ContractorRoute><ProfilePhotoRoute /></ContractorRoute>} />
      <Route path="/onboarding/description" element={<ContractorRoute><WhyHireYouRoute /></ContractorRoute>} />
      <Route path="/onboarding/availability" element={<ContractorRoute><AvailabilityIntroRoute /></ContractorRoute>} />
      <Route path="/onboarding/availability/schedule" element={<ContractorRoute><AvailabilityScheduleRoute /></ContractorRoute>} />
      <Route path="/onboarding/availability/tuesday" element={<ContractorRoute><TuesdayAvailabilityModalRoute /></ContractorRoute>} />
      <Route path="/onboarding/availability/monday" element={<ContractorRoute><MondayAvailabilityModalRoute /></ContractorRoute>} />
      <Route path="/onboarding/portfolio" element={<ContractorRoute><PortfolioEmptyRoute /></ContractorRoute>} />
      <Route path="/onboarding/portfolio/complete" element={<ContractorRoute><PortfolioFilledRoute /></ContractorRoute>} />
      <Route path="/dashboard/jobs" element={<ContractorRoute><DashboardJobsRoute /></ContractorRoute>} />
      <Route path="/dashboard/jobs/:jobId" element={<ContractorRoute><DashboardJobDetailsRoute /></ContractorRoute>} />
      <Route path="/dashboard/notifications" element={<ContractorRoute><DashboardNotificationsRoute /></ContractorRoute>} />
      <Route path="/dashboard/chats" element={<ContractorRoute><DashboardChatsRoute /></ContractorRoute>} />
      <Route path="/dashboard/contracts" element={<ContractorRoute><DashboardContractsRoute /></ContractorRoute>} />
      <Route path="/dashboard/appointments" element={<ContractorRoute><DashboardAppointmentsRoute /></ContractorRoute>} />
      <Route path="/dashboard/settings" element={<ContractorRoute><DashboardAccountSettingsRoute /></ContractorRoute>} />
      <Route path="/dashboard/business" element={<ContractorRoute><DashboardBusinessDetailsRoute /></ContractorRoute>} />
      <Route path="/dashboard/business/portfolio" element={<ContractorRoute><DashboardBusinessSettingsTabRoute initialTab="Portfolio" /></ContractorRoute>} />
      <Route path="/dashboard/business/availability" element={<ContractorRoute><DashboardBusinessSettingsTabRoute initialTab="Availability" /></ContractorRoute>} />
      <Route path="/dashboard/edit-profile" element={<ContractorRoute><DashboardEditProfileRoute /></ContractorRoute>} />
      <Route path="/dashboard/subscriptions" element={<ContractorRoute><DashboardSubscriptionsRoute /></ContractorRoute>} />
      <Route path="/dashboard/block-list" element={<ContractorRoute><DashboardBlockListRoute /></ContractorRoute>} />
      <Route path="/dashboard/language" element={<ContractorRoute><DashboardLanguageRoute /></ContractorRoute>} />
      <Route path="/dashboard/support" element={<ContractorRoute><DashboardSupportRoute /></ContractorRoute>} />
      <Route path="/dashboard/verify" element={<ContractorRoute><DashboardVerificationRoute /></ContractorRoute>} />
      <Route path="/dashboard/estimate-success" element={<ContractorRoute><DashboardEstimateSuccessRoute /></ContractorRoute>} />
      <Route path="/terms" element={<DashboardLegalRoute type="Terms" />} />
      <Route path="/privacy" element={<DashboardLegalRoute type="Privacy" />} />
      <Route path="/logout" element={<LogoutRoute />} />
      <Route path="*" element={<NotFoundRoute />} />
    </Routes>
  )
}

function updateField(updateState, field, value) {
  updateState((current) => ({ ...current, [field]: value }))
}

function RoleRoute() {
  const navigate = useNavigate()
  const { role, updateState } = useAppState()
  return <RoleSelection selectedRole={role} onRoleChange={(value) => updateField(updateState, 'role', value)} onContinue={() => navigate('/welcome')} />
}

function WelcomeRoute() {
  const navigate = useNavigate()
  const { role, welcomeSlide, updateState } = useAppState()
  return (
    <Welcome
      role={role}
      activeSlide={welcomeSlide}
      onSlideChange={(value) => updateField(updateState, 'welcomeSlide', value)}
      onContinue={() => navigate('/location')}
      onBack={() => navigate('/')}
    />
  )
}

function LocationRoute() {
  const navigate = useNavigate()
  return <LocationPermission onContinue={() => navigate('/notification')} onBack={() => navigate('/welcome')} />
}

function NotificationRoute() {
  const navigate = useNavigate()
  return <NotificationPermission onContinue={() => navigate('/signup')} onBack={() => navigate('/location')} />
}

function SignupRoute() {
  const navigate = useNavigate()
  const { account, updateState } = useAppState()
  function changeAccount(value) {
    updateState((current) => {
      const next = typeof value === 'function' ? value(current.account) : value
      const [firstName = '', ...rest] = (next.name ?? '').trim().split(/\s+/)
      return { ...current, account: next, profile: { ...current.profile, firstName, lastName: rest.join(' '), email: next.email ?? '', phone: next.phone ?? '' } }
    })
  }
  return <EmailSignup account={account} onAccountChange={changeAccount} onContinue={() => navigate('/otp')} onBack={() => navigate('/notification')} />
}

function OtpPlaceholderRoute() {
  const navigate = useNavigate()
  const { account } = useAppState()
  return <OtpPlaceholder account={account} onContinue={() => navigate('/otp/verify')} onBack={() => navigate('/signup')} />
}

function OtpVerificationRoute() {
  const navigate = useNavigate()
  const { account } = useAppState()
  return <OtpVerification account={account} onContinue={() => navigate('/password')} onBack={() => navigate('/otp')} />
}

function PasswordRoute() {
  const navigate = useNavigate()
  return <CreatePassword onContinue={() => navigate('/account-created')} onBack={() => navigate('/otp/verify')} />
}

function AccountCreatedRoute() {
  const navigate = useNavigate()
  return <AccountCreated onContinue={() => navigate('/subscription')} />
}

function SubscriptionPlanRoute() {
  const navigate = useNavigate()
  const { selectedPlan, updateState } = useAppState()
  return <SubscriptionPlan selectedPlan={selectedPlan} onPlanChange={(value) => updateField(updateState, 'selectedPlan', value)} onContinue={() => navigate('/payment')} onBack={() => navigate('/account-created')} />
}

function PaymentRoute() {
  const navigate = useNavigate()
  const { selectedPlan, selectedPaymentMethod, updateState } = useAppState()
  return <Payment selectedPlan={selectedPlan} selectedMethod={selectedPaymentMethod} onMethodChange={(value) => updateField(updateState, 'selectedPaymentMethod', value)} onContinue={() => navigate('/payment/details')} onBack={() => navigate('/subscription')} />
}

function PaymentDetailsRoute() {
  const navigate = useNavigate()
  const { selectedPlan, selectedPaymentMethod, updateState } = useAppState()
  return <PaymentDetails selectedPlan={selectedPlan} selectedMethod={selectedPaymentMethod} onMethodChange={(value) => updateField(updateState, 'selectedPaymentMethod', value)} onContinue={() => navigate('/subscription/confirmed')} onFailure={() => navigate('/payment/failed')} onBack={() => navigate('/payment')} />
}

function PaymentFailedRoute() {
  const navigate = useNavigate()
  return <PaymentFailed onBack={() => navigate('/payment/details')} onRetry={() => navigate('/payment')} />
}

function SubscriptionConfirmedRoute() {
  const navigate = useNavigate()
  const { role, selectedPlan } = useAppState()
  return <SubscriptionConfirm selectedPlan={selectedPlan} onBack={() => navigate('/payment/details')} onContinue={() => navigate(role === accountRoles.contractor ? '/onboarding/profile' : '/user-home')} />
}

function ContractorRoute({ children }) {
  const { role } = useAppState()
  return role === accountRoles.contractor ? children : <Navigate to="/user-home" replace />
}

function BusinessProfileRoute() {
  const navigate = useNavigate()
  return <BusinessProfile onBack={() => navigate('/subscription/confirmed')} onContinue={() => navigate('/onboarding/profile/details')} />
}

function BusinessProfileFormRoute() {
  const navigate = useNavigate()
  return <BusinessProfileForm onBack={() => navigate('/onboarding/profile')} onNext={() => navigate('/onboarding/radius')} />
}

function WorkRadiusRoute() {
  const navigate = useNavigate()
  return <WorkRadius onBack={() => navigate('/onboarding/profile/details')} onNext={() => navigate('/onboarding/rate')} />
}

function HourlyEstimateRoute() {
  const navigate = useNavigate()
  return <HourlyEstimate onBack={() => navigate('/onboarding/radius')} onNext={() => navigate('/onboarding/license')} />
}

function ContractorLicenseUploadRoute() {
  const navigate = useNavigate()
  return <ContractorLicenseUpload onBack={() => navigate('/onboarding/rate')} onNext={() => navigate('/onboarding/photo')} />
}

function ProfilePhotoRoute() {
  const navigate = useNavigate()
  return <ProfilePhoto onBack={() => navigate('/onboarding/license')} onNext={() => navigate('/onboarding/description')} />
}

function WhyHireYouRoute() {
  const navigate = useNavigate()
  return <WhyHireYou onBack={() => navigate('/onboarding/photo')} onNext={() => navigate('/onboarding/availability')} />
}

function AvailabilityIntroRoute() {
  const navigate = useNavigate()
  return <AvailabilityIntro onBack={() => navigate('/onboarding/description')} onNext={() => navigate('/onboarding/availability/schedule')} />
}

function AvailabilityScheduleRoute() {
  const navigate = useNavigate()
  return <AvailabilitySchedule onBack={() => navigate('/onboarding/availability')} onNext={() => navigate('/onboarding/portfolio')} />
}

function TuesdayAvailabilityModalRoute() {
  const navigate = useNavigate()
  return <TuesdayAvailabilityModal onBack={() => navigate('/onboarding/availability/schedule')} onNext={() => navigate('/onboarding/availability/monday')} />
}

function MondayAvailabilityModalRoute() {
  const navigate = useNavigate()
  return <MondayAvailabilityModal onBack={() => navigate('/onboarding/availability/tuesday')} onNext={() => navigate('/onboarding/portfolio')} />
}

function PortfolioEmptyRoute() {
  const navigate = useNavigate()
  return <PortfolioEmpty onBack={() => navigate('/onboarding/availability/schedule')} onNext={() => navigate('/onboarding/portfolio/complete')} />
}

function PortfolioFilledRoute() {
  const navigate = useNavigate()
  return <PortfolioFilled onBack={() => navigate('/onboarding/portfolio')} onNext={() => navigate('/dashboard/jobs')} />
}

function dashboardNavigate(navigate) {
  return (label) => {
    const routes = {
      Dashboard: '/dashboard/jobs',
      Jobs: '/dashboard/jobs',
      Notifications: '/dashboard/notifications',
      Chats: '/dashboard/chats',
      Contracts: '/dashboard/contracts',
      Appointments: '/dashboard/appointments',
      Settings: '/dashboard/settings',
      'Business Settings': '/dashboard/business',
      Details: '/dashboard/business',
      Portfolio: '/dashboard/business/portfolio',
      Availability: '/dashboard/business/availability',
      'Get Verified': '/dashboard/verify',
      'Edit Profile': '/dashboard/edit-profile',
      Subscriptions: '/dashboard/subscriptions',
      'Block List': '/dashboard/block-list',
      'Change Language': '/dashboard/language',
      'Contact Support': '/dashboard/support',
      'Log Out': '/logout',
    }
    navigate(routes[label] ?? '/dashboard/jobs')
  }
}

function DashboardJobsRoute() {
  const navigate = useNavigate()
  return <Jobs onNavigate={dashboardNavigate(navigate)} onOpenJob={() => navigate('/dashboard/jobs/1')} />
}

function DashboardJobDetailsRoute() {
  const navigate = useNavigate()
  const { jobId } = useParams()
  if (!mockJobs.some((job) => String(job.id) === jobId)) return <NotFoundRoute />
  return <JobDetails onNavigate={dashboardNavigate(navigate)} onEstimate={() => navigate('/dashboard/estimate-success')} />
}

function DashboardNotificationsRoute() {
  const navigate = useNavigate()
  return <Notifications onNavigate={dashboardNavigate(navigate)} />
}

function DashboardChatsRoute() {
  const navigate = useNavigate()
  return <Chats onNavigate={dashboardNavigate(navigate)} />
}

function DashboardContractsRoute() {
  const navigate = useNavigate()
  return <Contracts onNavigate={dashboardNavigate(navigate)} onComplete={() => navigate('/dashboard/estimate-success')} />
}

function DashboardAppointmentsRoute() {
  const navigate = useNavigate()
  return <Appointments onNavigate={dashboardNavigate(navigate)} />
}

function DashboardAccountSettingsRoute() {
  const navigate = useNavigate()
  return <AccountSettings onNavigate={dashboardNavigate(navigate)} />
}

function DashboardBusinessDetailsRoute() {
  const navigate = useNavigate()
  return <BusinessDetails onNavigate={dashboardNavigate(navigate)} />
}

function DashboardBusinessSettingsTabRoute({ initialTab }) {
  const navigate = useNavigate()
  return <BusinessProfileSettings active="Business Settings" initialTab={initialTab} onNavigate={dashboardNavigate(navigate)} />
}

function DashboardEditProfileRoute() {
  const navigate = useNavigate()
  return <EditProfile onNavigate={dashboardNavigate(navigate)} />
}

function DashboardSubscriptionsRoute() {
  const navigate = useNavigate()
  return <Subscriptions onNavigate={dashboardNavigate(navigate)} />
}

function DashboardBlockListRoute() {
  const navigate = useNavigate()
  return <BlockList onNavigate={dashboardNavigate(navigate)} />
}

function DashboardLanguageRoute() {
  const navigate = useNavigate()
  return <ChangeLanguageModal open onClose={() => navigate('/dashboard/settings')} onNavigate={dashboardNavigate(navigate)} />
}

function DashboardSupportRoute() {
  const navigate = useNavigate()
  return <ContactSupport onNavigate={dashboardNavigate(navigate)} />
}

function DashboardVerificationRoute() {
  const navigate = useNavigate()
  return <ContractorVerification onNavigate={dashboardNavigate(navigate)} />
}

function DashboardEstimateSuccessRoute() {
  const navigate = useNavigate()
  return <EstimateSuccess onNavigate={dashboardNavigate(navigate)} onDone={() => navigate('/dashboard/jobs/1')} />
}

function DashboardLegalRoute({ type }) {
  const navigate = useNavigate()
  return <LegalPage type={type} onNavigate={dashboardNavigate(navigate)} />
}

function UserHomeRoute() {
  const navigate = useNavigate()
  const { role } = useAppState()
  if (role !== accountRoles.user) return <Navigate to="/dashboard/jobs" replace />
  return (
    <main className="app-status-page">
      <h1>User account created</h1>
      <p>This prototype completes the shared account flow. The user dashboard requires backend and product integration.</p>
      <button type="button" onClick={() => navigate('/')}>Return to role selection</button>
    </main>
  )
}

function LogoutRoute() {
  const navigate = useNavigate()
  const { resetState } = useAppState()
  useEffect(() => {
    resetState()
    navigate('/', { replace: true })
  }, [resetState, navigate])
  return null
}

function NotFoundRoute() {
  const navigate = useNavigate()
  return (
    <main className="app-status-page">
      <h1>Page not found</h1>
      <p>The requested screen is not available.</p>
      <button type="button" onClick={() => navigate('/')}>Return home</button>
    </main>
  )
}

export default App