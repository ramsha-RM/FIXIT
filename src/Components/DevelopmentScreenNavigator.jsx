import { useState } from 'react'
import AccountCreated from '../Pages/auth/AccountCreated.jsx'
import BusinessProfile from '../Pages/auth/BusinessProfile.jsx'
import BusinessProfileForm from '../Pages/dashboard/BusinessProfileForm.jsx'
import WorkRadius from '../Pages/dashboard/WorkRadius.jsx'
import HourlyEstimate from '../Pages/dashboard/HourlyEstimate.jsx'
import ContractorLicenseUpload from '../Pages/dashboard/ContractorLicenseUpload.jsx'
import ProfilePhoto from '../Pages/dashboard/ProfilePhoto.jsx'
import WhyHireYou from '../Pages/dashboard/WhyHireYou.jsx'
import AvailabilityIntro from '../Pages/dashboard/AvailabilityIntro.jsx'
import AvailabilitySchedule from '../Pages/dashboard/AvailabilitySchedule.jsx'
import TuesdayAvailabilityModal from '../Pages/dashboard/TuesdayAvailabilityModal.jsx'
import MondayAvailabilityModal from '../Pages/dashboard/MondayAvailabilityModal.jsx'
import PortfolioEmpty from '../Pages/dashboard/PortfolioEmpty.jsx'
import PortfolioFilled from '../Pages/dashboard/PortfolioFilled.jsx'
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
} from '../Pages/dashboard/DashboardSettings.jsx'
import { Chats, Contracts, EstimateSuccess, JobDetails, Jobs, Notifications } from '../Pages/dashboard/DashboardExtras.jsx'
import CreatePassword from '../Pages/auth/CreatePassword.jsx'
import EmailSignup from '../Pages/auth/EmailSignup.jsx'
import LocationPermission from '../Pages/auth/LocationPermission.jsx'
import NotificationPermission from '../Pages/auth/NotificationPermission.jsx'
import OtpPlaceholder from '../Pages/auth/OtpPlaceholder.jsx'
import OtpVerification from '../Pages/auth/OtpVerification.jsx'
import Payment from '../Pages/auth/Payment.jsx'
import PaymentDetails from '../Pages/auth/PaymentDetails.jsx'
import PaymentFailed from '../Pages/auth/PaymentFailed.jsx'
import RoleSelection from '../Pages/auth/RoleSelection.jsx'
import SubscriptionConfirm from '../Pages/auth/SubscriptionConfirm.jsx'
import SubscriptionPlan from '../Pages/auth/SubscriptionPlan.jsx'
import Welcome from '../Pages/auth/Welcome.jsx'
import { mockAccount } from '../data/profiles'
import { accountRoles } from '../constants/roles'
import './DevelopmentScreenNavigator.css'

const screenGroups = [
  {
    label: 'Authentication',
    screens: [
      { id: 'role', label: 'Role selection' },
      { id: 'welcome', label: 'Welcome / onboarding' },
      { id: 'email', label: 'Email / phone signup' },
      { id: 'otp-placeholder', label: 'OTP placeholder' },
      { id: 'otp-verification', label: 'OTP verification' },
      { id: 'password', label: 'Create password' },
      { id: 'created', label: 'Account created' },
    ],
  },
  {
    label: 'Permissions',
    screens: [
      { id: 'location', label: 'Location permission' },
      { id: 'notification', label: 'Notification permission' },
    ],
  },
  {
    label: 'Subscription and Payment',
    screens: [
      { id: 'subscription-plan', label: 'Subscription plan' },
      { id: 'payment', label: 'Payment method' },
      { id: 'payment-failed', label: 'Payment failed' },
      { id: 'payment-details', label: 'Payment details' },
      { id: 'subscription-confirm', label: 'Subscription confirmation' },
    ],
  },
  {
    label: 'Business Profile',
    screens: [
      { id: 'business-profile', label: 'Business profile introduction' },
      { id: 'dashboard-profile', label: 'Business profile form' },
    ],
  },
  {
    label: 'Dashboard Setup',
    screens: [
      { id: 'dashboard-radius', label: 'Work radius' },
      { id: 'dashboard-rate', label: 'Hourly estimate' },
      { id: 'dashboard-license', label: 'Contractor license upload' },
      { id: 'dashboard-photo', label: 'Profile photo' },
      { id: 'dashboard-description', label: 'Why should clients hire you?' },
    ],
  },
  {
    label: 'Availability',
    screens: [
      { id: 'dashboard-availability', label: 'Availability introduction' },
      { id: 'dashboard-schedule', label: 'Availability schedule' },
      { id: 'dashboard-tuesday', label: 'Tuesday availability modal' },
      { id: 'dashboard-monday', label: 'Monday availability modal' },
    ],
  },
  {
    label: 'Portfolio',
    screens: [
      { id: 'dashboard-portfolio-empty', label: 'Empty portfolio' },
      { id: 'dashboard-portfolio-filled', label: 'Filled portfolio' },
    ],
  },
  {
    label: 'Contractor Dashboard',
    screens: [
      { id: 'dashboard-chats', label: 'Chats' },
      { id: 'dashboard-chat-menu', label: 'Chats - menu' },
      { id: 'dashboard-chat-block', label: 'Chats - block user' },
      { id: 'dashboard-notifications-empty', label: 'Notifications (empty)' },
      { id: 'dashboard-notifications', label: 'Notifications' },
      { id: 'dashboard-contracts-saved', label: 'Contracts - saved' },
      { id: 'dashboard-contracts-progress', label: 'Contracts - in progress' },
      { id: 'dashboard-contracts-completed', label: 'Contracts - completed' },
      { id: 'dashboard-jobs', label: 'Jobs near me' },
      { id: 'dashboard-jobs-filter', label: 'Jobs - filters' },
      { id: 'dashboard-job-details', label: 'Job details' },
      { id: 'dashboard-estimate-success', label: 'Estimate success' },
      { id: 'dashboard-account-settings', label: 'Settings' },
      { id: 'dashboard-edit-profile', label: 'Edit profile' },
      { id: 'dashboard-terms', label: 'Terms & use' },
      { id: 'dashboard-privacy', label: 'Privacy policy' },
      { id: 'dashboard-block-list', label: 'Block list' },
      { id: 'dashboard-contact-support', label: 'Contact support' },
      { id: 'dashboard-business-details', label: 'Business details' },
      { id: 'dashboard-settings-details', label: 'Settings - details' },
      { id: 'dashboard-settings-portfolio', label: 'Settings - portfolio' },
      { id: 'dashboard-settings-availability', label: 'Settings - availability' },
      { id: 'dashboard-availability-tuesday', label: 'Availability - Tuesday modal' },
      { id: 'dashboard-availability-monday', label: 'Availability - Monday modal' },
      { id: 'dashboard-subscriptions', label: 'Subscriptions' },
      { id: 'dashboard-subscriptions-expired', label: 'Subscriptions - expired' },
      { id: 'dashboard-language', label: 'Change language' },
      { id: 'dashboard-verify', label: 'Get Verified' },
      { id: 'dashboard-appointments', label: 'Appointments' },
    ],
  },
]

function DevelopmentScreenNavigator() {
  const [selectedScreen, setSelectedScreen] = useState('role')
  const [welcomeSlide, setWelcomeSlide] = useState(0)
  const [role, setRole] = useState(accountRoles.contractor)
  const [account, setAccount] = useState(mockAccount)
  const [selectedPlan, setSelectedPlan] = useState('annual')
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card')

  function navigateTo(screen) {
    const screenByLabel = {
      Dashboard: 'dashboard-jobs',
      Jobs: 'dashboard-jobs',
      Notifications: 'dashboard-notifications',
      Chats: 'dashboard-chats',
      Contracts: 'dashboard-contracts-saved',
      Appointments: 'dashboard-appointments',
      Settings: 'dashboard-account-settings',
      'Business Settings': 'dashboard-business-details',
      'Get Verified': 'dashboard-verify',
      'Edit Profile': 'dashboard-edit-profile',
      Subscriptions: 'dashboard-subscriptions',
      'Block List': 'dashboard-block-list',
      'Change Language': 'dashboard-language',
      'Contact Support': 'dashboard-contact-support',
      'Log Out': 'role',
      Details: 'dashboard-business-details',
      Portfolio: 'dashboard-settings-portfolio',
      Availability: 'dashboard-settings-availability',
    }
    setSelectedScreen(screenByLabel[screen] ?? screen)
  }

  function renderSelectedScreen() {
    if (selectedScreen === 'role') {
      return (
        <RoleSelection
          selectedRole={role}
          onRoleChange={setRole}
          onContinue={() => navigateTo('welcome')}
        />
      )
    }

    if (selectedScreen === 'welcome') {
      return (
        <Welcome
          role={role}
          activeSlide={welcomeSlide}
          onSlideChange={setWelcomeSlide}
          onContinue={() => navigateTo('location')}
          onBack={() => navigateTo('role')}
        />
      )
    }

    if (selectedScreen === 'location') {
      return (
        <LocationPermission
          onContinue={() => navigateTo('notification')}
          onBack={() => navigateTo('welcome')}
        />
      )
    }

    if (selectedScreen === 'notification') {
      return (
        <NotificationPermission
          onContinue={() => navigateTo('email')}
          onBack={() => navigateTo('location')}
        />
      )
    }

    if (selectedScreen === 'email') {
      return (
        <EmailSignup
          account={account}
          onAccountChange={setAccount}
          onContinue={() => navigateTo('otp-placeholder')}
          onBack={() => navigateTo('notification')}
        />
      )
    }

    if (selectedScreen === 'otp-placeholder') {
      return (
        <OtpPlaceholder
          account={account}
          onContinue={() => navigateTo('otp-verification')}
          onBack={() => navigateTo('email')}
        />
      )
    }

    if (selectedScreen === 'otp-verification') {
      return (
        <OtpVerification
          account={account}
          onContinue={() => navigateTo('password')}
          onBack={() => navigateTo('otp-placeholder')}
        />
      )
    }

    if (selectedScreen === 'password') {
      return (
        <CreatePassword
          onContinue={() => navigateTo('created')}
          onBack={() => navigateTo('otp-verification')}
        />
      )
    }

    if (selectedScreen === 'created') {
      return <AccountCreated onContinue={() => navigateTo('subscription-plan')} />
    }

    if (selectedScreen === 'subscription-plan') {
      return (
        <SubscriptionPlan
          selectedPlan={selectedPlan}
          onPlanChange={setSelectedPlan}
          onContinue={() => navigateTo('payment')}
          onBack={() => navigateTo('created')}
        />
      )
    }

    if (selectedScreen === 'payment') {
      return (
        <Payment
          selectedPlan={selectedPlan}
          selectedMethod={selectedPaymentMethod}
          onMethodChange={setSelectedPaymentMethod}
          onContinue={() => navigateTo('payment-details')}
          onBack={() => navigateTo('subscription-plan')}
        />
      )
    }

    if (selectedScreen === 'payment-details') {
      return (
        <PaymentDetails
          selectedPlan={selectedPlan}
          selectedMethod={selectedPaymentMethod}
          onMethodChange={setSelectedPaymentMethod}
          onContinue={() => navigateTo('subscription-confirm')}
          onFailure={() => navigateTo('payment-failed')}
          onBack={() => navigateTo('payment')}
        />
      )
    }

    if (selectedScreen === 'payment-failed') {
      return (
        <PaymentFailed
          onBack={() => navigateTo('payment-details')}
          onRetry={() => navigateTo('payment')}
        />
      )
    }

    if (selectedScreen === 'subscription-confirm') {
      return (
        <SubscriptionConfirm
          selectedPlan={selectedPlan}
          onBack={() => navigateTo('payment-details')}
          onContinue={() => navigateTo(role === accountRoles.contractor ? 'business-profile' : 'role')}
        />
      )
    }

    if (selectedScreen === 'business-profile') {
      return (
        <BusinessProfile
          onBack={() => navigateTo('subscription-confirm')}
          onContinue={() => navigateTo('dashboard-profile')}
        />
      )
    }

    if (selectedScreen === 'dashboard-profile') {
      return (
        <BusinessProfileForm
          onBack={() => navigateTo('business-profile')}
          onNext={() => navigateTo('dashboard-radius')}
        />
      )
    }

    if (selectedScreen === 'dashboard-radius') {
      return (
        <WorkRadius
          onBack={() => navigateTo('dashboard-profile')}
          onNext={() => navigateTo('dashboard-rate')}
        />
      )
    }

    if (selectedScreen === 'dashboard-rate') {
      return (
        <HourlyEstimate
          onBack={() => navigateTo('dashboard-radius')}
          onNext={() => navigateTo('dashboard-license')}
        />
      )
    }

    if (selectedScreen === 'dashboard-license') {
      return (
        <ContractorLicenseUpload
          onBack={() => navigateTo('dashboard-rate')}
          onNext={() => navigateTo('dashboard-photo')}
        />
      )
    }

    if (selectedScreen === 'dashboard-photo') {
      return (
        <ProfilePhoto
          onBack={() => navigateTo('dashboard-license')}
          onNext={() => navigateTo('dashboard-description')}
        />
      )
    }

    if (selectedScreen === 'dashboard-description') {
      return (
        <WhyHireYou
          onBack={() => navigateTo('dashboard-photo')}
          onNext={() => navigateTo('dashboard-availability')}
        />
      )
    }

    if (selectedScreen === 'dashboard-availability') {
      return (
        <AvailabilityIntro
          onBack={() => navigateTo('dashboard-description')}
          onNext={() => navigateTo('dashboard-schedule')}
        />
      )
    }

    if (selectedScreen === 'dashboard-schedule') {
      return (
        <AvailabilitySchedule
          onBack={() => navigateTo('dashboard-availability')}
          onNext={() => navigateTo('dashboard-tuesday')}
        />
      )
    }

    if (selectedScreen === 'dashboard-tuesday') {
      return (
        <TuesdayAvailabilityModal
          onBack={() => navigateTo('dashboard-schedule')}
          onNext={() => navigateTo('dashboard-monday')}
        />
      )
    }

    if (selectedScreen === 'dashboard-monday') {
      return (
        <MondayAvailabilityModal
          onBack={() => navigateTo('dashboard-tuesday')}
          onNext={() => navigateTo('dashboard-portfolio-empty')}
        />
      )
    }

    if (selectedScreen === 'dashboard-portfolio-empty') {
      return (
        <PortfolioEmpty
          onBack={() => navigateTo('dashboard-monday')}
          onNext={() => navigateTo('dashboard-portfolio-filled')}
        />
      )
    }

    if (selectedScreen === 'dashboard-portfolio-filled') {
      return (
        <PortfolioFilled
          onBack={() => navigateTo('dashboard-portfolio-empty')}
          onNext={() => navigateTo('role')}
        />
      )
    }

    if (selectedScreen === 'dashboard-chats') {
      return <Chats key="dashboard-chats" onNavigate={navigateTo} />
    }

    if (selectedScreen === 'dashboard-chat-menu') {
      return <Chats key="dashboard-chat-menu" onNavigate={navigateTo} initialMenuOpen />
    }

    if (selectedScreen === 'dashboard-chat-block') {
      return <Chats key="dashboard-chat-block" onNavigate={navigateTo} initialBlocked />
    }

    if (selectedScreen === 'dashboard-notifications-empty') {
      return <Notifications key="dashboard-notifications-empty" onNavigate={navigateTo} empty />
    }

    if (selectedScreen === 'dashboard-notifications') {
      return <Notifications key="dashboard-notifications" onNavigate={navigateTo} />
    }

    if (selectedScreen === 'dashboard-contracts-saved') {
      return <Contracts key="dashboard-contracts-saved" onNavigate={navigateTo} />
    }

    if (selectedScreen === 'dashboard-contracts-progress') {
      return <Contracts key="dashboard-contracts-progress" onNavigate={navigateTo} initialTab="In Progress" />
    }

    if (selectedScreen === 'dashboard-contracts-completed') {
      return <Contracts key="dashboard-contracts-completed" onNavigate={navigateTo} initialTab="Completed" />
    }

    if (selectedScreen === 'dashboard-jobs') {
      return <Jobs key="dashboard-jobs" onNavigate={navigateTo} onOpenJob={() => navigateTo('dashboard-job-details')} />
    }

    if (selectedScreen === 'dashboard-jobs-filter') {
      return <Jobs key="dashboard-jobs-filter" onNavigate={navigateTo} initialFilterOpen onOpenJob={() => navigateTo('dashboard-job-details')} />
    }

    if (selectedScreen === 'dashboard-job-details') {
      return <JobDetails onNavigate={navigateTo} onEstimate={() => navigateTo('dashboard-estimate-success')} />
    }

    if (selectedScreen === 'dashboard-estimate-success') {
      return <EstimateSuccess onNavigate={navigateTo} onDone={() => navigateTo('dashboard-job-details')} />
    }

    if (selectedScreen === 'dashboard-account-settings') {
      return <AccountSettings key="dashboard-account-settings" onNavigate={navigateTo} />
    }

    if (selectedScreen === 'dashboard-edit-profile') {
      return <EditProfile key="dashboard-edit-profile" onNavigate={navigateTo} />
    }

    if (selectedScreen === 'dashboard-terms') {
      return <LegalPage key="dashboard-terms" type="Terms" onNavigate={navigateTo} />
    }

    if (selectedScreen === 'dashboard-privacy') {
      return <LegalPage key="dashboard-privacy" type="Privacy" onNavigate={navigateTo} />
    }

    if (selectedScreen === 'dashboard-block-list') {
      return <BlockList key="dashboard-block-list" onNavigate={navigateTo} />
    }

    if (selectedScreen === 'dashboard-contact-support') {
      return <ContactSupport key="dashboard-contact-support" onNavigate={navigateTo} />
    }

    if (selectedScreen === 'dashboard-business-details') {
      return <BusinessDetails key="dashboard-business-details" onNavigate={navigateTo} />
    }

    if (selectedScreen === 'dashboard-settings-details') {
      return <BusinessProfileSettings key="dashboard-settings-details" onNavigate={navigateTo} showTabs={false} />
    }

    if (selectedScreen === 'dashboard-settings-portfolio') {
      return <BusinessProfileSettings key="dashboard-settings-portfolio" onNavigate={navigateTo} initialTab="Portfolio" />
    }

    if (selectedScreen === 'dashboard-settings-availability') {
      return <BusinessProfileSettings key="dashboard-settings-availability" onNavigate={navigateTo} initialTab="Availability" />
    }

    if (selectedScreen === 'dashboard-availability-tuesday') {
      return <BusinessProfileSettings key="dashboard-availability-tuesday" onNavigate={navigateTo} initialTab="Availability" initialAvailabilityModal="Tuesday" />
    }

    if (selectedScreen === 'dashboard-availability-monday') {
      return <BusinessProfileSettings key="dashboard-availability-monday" onNavigate={navigateTo} initialTab="Availability" initialAvailabilityModal="Monday" />
    }

    if (selectedScreen === 'dashboard-subscriptions') {
      return <Subscriptions key="dashboard-subscriptions" onNavigate={navigateTo} />
    }

    if (selectedScreen === 'dashboard-subscriptions-expired') {
      return <Subscriptions key="dashboard-subscriptions-expired" onNavigate={navigateTo} expired />
    }

    if (selectedScreen === 'dashboard-language') {
      return <ChangeLanguageModal key="dashboard-language" open onClose={() => navigateTo('dashboard-settings-details')} onNavigate={navigateTo} />
    }

    if (selectedScreen === 'dashboard-verify') {
      return <ContractorVerification key="dashboard-verify" onNavigate={navigateTo} />
    }

    if (selectedScreen === 'dashboard-appointments') {
      return <Appointments key="dashboard-appointments" onNavigate={navigateTo} />
    }

    return (
      <SubscriptionConfirm
        selectedPlan={selectedPlan}
        onBack={() => navigateTo('payment-details')}
        onContinue={() => navigateTo('business-profile')}
      />
    )
  }

  return (
    <>
      {renderSelectedScreen()}
      <details className="dev-screen-navigator">
        <summary>Preview screens</summary>
        <div className="dev-screen-navigator__panel">
          <label htmlFor="dev-screen-select">Open screen</label>
          <select
            id="dev-screen-select"
            value={selectedScreen}
            onChange={(event) => navigateTo(event.target.value)}
          >
            {screenGroups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.screens.map((screen) => (
                  <option key={screen.id} value={screen.id}>{screen.label}</option>
                ))}
              </optgroup>
            ))}
          </select>
          <button
            type="button"
            onClick={() => window.location.assign(window.location.pathname)}
          >
            Exit preview
          </button>
        </div>
      </details>
    </>
  )
}

export default DevelopmentScreenNavigator
