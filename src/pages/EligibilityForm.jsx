import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User,
  Globe,
  Plane,
  FileText,
  Calendar,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Upload,
  X,
  AlertCircle,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { countriesData } from '../data/countriesData'

const steps = [
  { id: 1, title: 'Personal Info', icon: User },
  { id: 2, title: 'Visa Requirements', icon: Globe },
  { id: 3, title: 'Travel History', icon: Plane },
  { id: 4, title: 'Education/Work', icon: FileText },
  { id: 5, title: 'Documents', icon: Upload },
  { id: 6, title: 'Confirmation', icon: CheckCircle },
]

const EligibilityForm = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    nationality: '',
    currentCountry: '',
    dateOfBirth: '',
    gender: '',
    destinationCountry: '',
    visaType: '',
    intendedTravelDate: '',
    durationOfStay: '',
    hasTravelledBefore: '',
    refusedVisaBefore: '',
    visaRefusalDetails: '',
    highestQualification: '',
    occupation: '',
    incomeRange: '',
    employerName: '',
    passport: null,
    photo: null,
    bankStatement: null,
    resume: null,
    agreeToTerms: false,
  })
  const [errors, setErrors] = useState({})
  const [showToast, setShowToast] = useState(false)
  const [showThankYou, setShowThankYou] = useState(false)

  const visaTypes = [
    'Tourist Visa',
    'Student Visa',
    'Work Visa',
    'Business Visa',
    'Family Visa',
    'PR Visa',
  ]

  const durations = [
    'Less than 1 month',
    '1-3 months',
    '3-6 months',
    '6 months to 1 year',
    '1-2 years',
    '2+ years',
  ]

  const qualifications = [
    'High School',
    'Diploma',
    "Bachelor's Degree",
    "Master's Degree",
    'PhD',
    'Other',
  ]

  const occupations = [
    'Student',
    'Employed',
    'Self-Employed',
    'Business Owner',
    'Unemployed',
    'Retired',
    'Other',
  ]

  const incomeRanges = [
    'Under $1,000',
    '$1,000 - $2,500',
    '$2,500 - $5,000',
    '$5,000 - $10,000',
    '$10,000+',
  ]

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
    if (errors[field]) {
      setErrors({ ...errors, [field]: null })
    }
  }

  const handleFileChange = (field, file) => {
    setFormData({ ...formData, [field]: file })
  }

  const validateStep = (step) => {
    const newErrors = {}
    switch (step) {
      case 1:
        if (!formData.fullName) newErrors.fullName = 'Name is required'
        if (!formData.email) newErrors.email = 'Email is required'
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email'
        if (!formData.phone) newErrors.phone = 'Phone is required'
        if (!formData.nationality) newErrors.nationality = 'Nationality is required'
        if (!formData.currentCountry) newErrors.currentCountry = 'Current country is required'
        break
      case 2:
        if (!formData.destinationCountry)
          newErrors.destinationCountry = 'Destination is required'
        if (!formData.visaType) newErrors.visaType = 'Visa type is required'
        if (!formData.intendedTravelDate)
          newErrors.intendedTravelDate = 'Travel date is required'
        if (!formData.durationOfStay)
          newErrors.durationOfStay = 'Duration is required'
        break
      case 3:
        if (!formData.hasTravelledBefore)
          newErrors.hasTravelledBefore = 'Required'
        if (formData.hasTravelledBefore === 'Yes' && !formData.visaRefusalDetails)
          newErrors.visaRefusalDetails = 'Please provide details'
        if (formData.refusedVisaBefore === 'Yes' && !formData.visaRefusalDetails)
          newErrors.visaRefusalDetails = 'Please provide details'
        break
      case 4:
        if (!formData.highestQualification)
          newErrors.highestQualification = 'Required'
        if (!formData.occupation) newErrors.occupation = 'Required'
        break
      case 5:
        break
      case 6:
        if (!formData.agreeToTerms)
          newErrors.agreeToTerms = 'You must agree to terms'
        break
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    setCurrentStep(currentStep - 1)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validateStep(currentStep)) return

    localStorage.setItem('visaApplication', JSON.stringify(formData))
    setShowThankYou(true)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-6">
              Personal Information
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2">Full Name *</label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  className="w-full"
                  placeholder="Enter your full name"
                />
                {errors.fullName && (
                  <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>
                )}
              </div>
              <div>
                <label className="block mb-2">Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full"
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                )}
              </div>
              <div>
                <label className="block mb-2">Phone Number *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="w-full"
                  placeholder="+1 234 567 8900"
                />
                {errors.phone && (
                  <p className="text-red-400 text-sm mt-1">{errors.phone}</p>
                )}
              </div>
              <div>
                <label className="block mb-2">Nationality *</label>
                <input
                  type="text"
                  value={formData.nationality}
                  onChange={(e) =>
                    handleChange('nationality', e.target.value)
                  }
                  className="w-full"
                  placeholder="Your nationality"
                />
                {errors.nationality && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.nationality}
                  </p>
                )}
              </div>
              <div>
                <label className="block mb-2">
                  Current Country of Residence *
                </label>
                <input
                  type="text"
                  value={formData.currentCountry}
                  onChange={(e) =>
                    handleChange('currentCountry', e.target.value)
                  }
                  className="w-full"
                  placeholder="Where do you live?"
                />
                {errors.currentCountry && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.currentCountry}
                  </p>
                )}
              </div>
              <div>
                <label className="block mb-2">Date of Birth</label>
                <input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) =>
                    handleChange('dateOfBirth', e.target.value)
                  }
                  className="w-full"
                />
              </div>
            </div>
            <div>
              <label className="block mb-2">Gender</label>
              <div className="flex gap-4">
                {['Male', 'Female', 'Other'].map((gender) => (
                  <label key={gender} className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="gender"
                      value={gender}
                      checked={formData.gender === gender}
                      onChange={(e) =>
                        handleChange('gender', e.target.value)
                      }
                      className="w-4 h-4"
                    />
                    <span className="text-white">{gender}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )
      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-6">
              Visa Requirements
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2">Destination Country *</label>
                <select
                  value={formData.destinationCountry}
                  onChange={(e) =>
                    handleChange('destinationCountry', e.target.value)
                  }
                  className="w-full"
                >
                  <option value="">Select Country</option>
                  {countriesData.map((country) => (
                    <option key={country.id} value={country.name}>
                      {country.name}
                    </option>
                  ))}
                </select>
                {errors.destinationCountry && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.destinationCountry}
                  </p>
                )}
              </div>
              <div>
                <label className="block mb-2">Visa Type *</label>
                <select
                  value={formData.visaType}
                  onChange={(e) =>
                    handleChange('visaType', e.target.value)
                  }
                  className="w-full"
                >
                  <option value="">Select Visa Type</option>
                  {visaTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.visaType && (
                  <p className="text-red-400 text-sm mt-1">{errors.visaType}</p>
                )}
              </div>
              <div>
                <label className="block mb-2">Intended Travel Date *</label>
                <input
                  type="date"
                  value={formData.intendedTravelDate}
                  onChange={(e) =>
                    handleChange('intendedTravelDate', e.target.value)
                  }
                  className="w-full"
                />
                {errors.intendedTravelDate && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.intendedTravelDate}
                  </p>
                )}
              </div>
              <div>
                <label className="block mb-2">Duration of Stay *</label>
                <select
                  value={formData.durationOfStay}
                  onChange={(e) =>
                    handleChange('durationOfStay', e.target.value)
                  }
                  className="w-full"
                >
                  <option value="">Select Duration</option>
                  {durations.map((duration) => (
                    <option key={duration} value={duration}>
                      {duration}
                    </option>
                  ))}
                </select>
                {errors.durationOfStay && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.durationOfStay}
                  </p>
                )}
              </div>
            </div>
          </div>
        )
      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-6">
              Travel History
            </h3>
            <div>
              <label className="block mb-3">
                Have you travelled internationally before? *
              </label>
              <div className="flex gap-4">
                {['Yes', 'No'].map((option) => (
                  <label
                    key={option}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="hasTravelledBefore"
                      value={option}
                      checked={formData.hasTravelledBefore === option}
                      onChange={(e) =>
                        handleChange('hasTravelledBefore', e.target.value)
                      }
                      className="w-4 h-4"
                    />
                    <span className="text-white">{option}</span>
                  </label>
                ))}
              </div>
              {errors.hasTravelledBefore && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.hasTravelledBefore}
                </p>
              )}
            </div>
            <div>
              <label className="block mb-3">
                Have you been refused a visa before? *
              </label>
              <div className="flex gap-4">
                {['Yes', 'No'].map((option) => (
                  <label
                    key={option}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="refusedVisaBefore"
                      value={option}
                      checked={formData.refusedVisaBefore === option}
                      onChange={(e) =>
                        handleChange('refusedVisaBefore', e.target.value)
                      }
                      className="w-4 h-4"
                    />
                    <span className="text-white">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            {(formData.hasTravelledBefore === 'Yes' ||
              formData.refusedVisaBefore === 'Yes') && (
              <div>
                <label className="block mb-2">
                  Please provide details
                </label>
                <textarea
                  value={formData.visaRefusalDetails}
                  onChange={(e) =>
                    handleChange('visaRefusalDetails', e.target.value)
                  }
                  className="w-full h-24"
                  placeholder="Describe the circumstances..."
                />
                {errors.visaRefusalDetails && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.visaRefusalDetails}
                  </p>
                )}
              </div>
            )}
          </div>
        )
      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-6">
              Education / Work Details
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2">
                  Highest Qualification *
                </label>
                <select
                  value={formData.highestQualification}
                  onChange={(e) =>
                    handleChange('highestQualification', e.target.value)
                  }
                  className="w-full"
                >
                  <option value="">Select Qualification</option>
                  {qualifications.map((q) => (
                    <option key={q} value={q}>
                      {q}
                    </option>
                  ))}
                </select>
                {errors.highestQualification && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.highestQualification}
                  </p>
                )}
              </div>
              <div>
                <label className="block mb-2">Occupation *</label>
                <select
                  value={formData.occupation}
                  onChange={(e) =>
                    handleChange('occupation', e.target.value)
                  }
                  className="w-full"
                >
                  <option value="">Select Occupation</option>
                  {occupations.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
                {errors.occupation && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.occupation}
                  </p>
                )}
              </div>
              <div>
                <label className="block mb-2">Monthly Income Range</label>
                <select
                  value={formData.incomeRange}
                  onChange={(e) =>
                    handleChange('incomeRange', e.target.value)
                  }
                  className="w-full"
                >
                  <option value="">Select Income Range</option>
                  {incomeRanges.map((income) => (
                    <option key={income} value={income}>
                      {income}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block mb-2">Employer Name</label>
                <input
                  type="text"
                  value={formData.employerName}
                  onChange={(e) =>
                    handleChange('employerName', e.target.value)
                  }
                  className="w-full"
                  placeholder="Your employer"
                />
              </div>
            </div>
          </div>
        )
      case 5:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-6">
              Documents Checklist
            </h3>
            <p className="text-white/60 mb-6">
              Please upload the following documents (optional for now)
            </p>
            {[
              { key: 'passport', label: 'Passport Copy' },
              { key: 'photo', label: 'Recent Photo' },
              { key: 'bankStatement', label: 'Bank Statement' },
              { key: 'resume', label: 'Resume/CV' },
            ].map(({ key, label }) => (
              <div key={key} className="glass-card p-4">
                <label className="block mb-2 text-white">{label}</label>
                <input
                  type="file"
                  onChange={(e) =>
                    handleFileChange(key, e.target.files[0])
                  }
                  className="w-full"
                  accept=".pdf,.jpg,.jpeg,.png"
                />
                {formData[key] && (
                  <p className="text-secondary text-sm mt-2">
                    ✓ {formData[key].name}
                  </p>
                )}
              </div>
            ))}
          </div>
        )
      case 6:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-6">
              Confirmation
            </h3>
            <div className="glass-card p-6 mb-6">
              <h4 className="text-lg font-semibold text-white mb-4">
                Application Summary
              </h4>
              <div className="space-y-2 text-white/70">
                <p>
                  <span className="text-white">Name:</span> {formData.fullName}
                </p>
                <p>
                  <span className="text-white">Email:</span> {formData.email}
                </p>
                <p>
                  <span className="text-white">Destination:</span>{' '}
                  {formData.destinationCountry}
                </p>
                <p>
                  <span className="text-white">Visa Type:</span>{' '}
                  {formData.visaType}
                </p>
                <p>
                  <span className="text-white">Travel Date:</span>{' '}
                  {formData.intendedTravelDate}
                </p>
              </div>
            </div>
            <div>
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.agreeToTerms}
                  onChange={(e) =>
                    handleChange('agreeToTerms', e.target.checked)
                  }
                  className="w-5 h-5 mt-1"
                />
                <span className="text-white/70">
                  I agree to the Terms and Conditions and Privacy Policy. I
                  confirm that all information provided is accurate and true
                  to the best of my knowledge.
                </span>
              </label>
              {errors.agreeToTerms && (
                <p className="text-red-400 text-sm mt-2">
                  {errors.agreeToTerms}
                </p>
              )}
            </div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Visa <span className="text-gradient">Eligibility</span> Check
          </h1>
          <p className="text-xl text-white/70">
            Complete the form below to check your visa eligibility
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex justify-between items-center mb-4 overflow-x-auto">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex items-center ${
                  index < steps.length - 1 ? 'flex-1' : ''
                }`}
              >
                <div
                  className={`flex flex-col items-center ${
                    step.id <= currentStep ? '' : 'opacity-40'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      step.id === currentStep
                        ? 'bg-secondary text-primary'
                        : step.id < currentStep
                        ? 'bg-green-500 text-white'
                        : 'bg-white/10 text-white'
                    }`}
                  >
                    {step.id < currentStep ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <step.icon className="w-5 h-5" />
                    )}
                  </div>
                  <span className="text-xs text-white/60 mt-2 hidden sm:block">
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      step.id < currentStep
                        ? 'bg-green-500'
                        : 'bg-white/10'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderStepContent()}
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between mt-8">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`btn-secondary flex items-center space-x-2 ${
                currentStep === 1 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Previous</span>
            </button>
            {currentStep < 6 ? (
              <button
                onClick={nextStep}
                className="btn-primary flex items-center space-x-2"
              >
                <span>Next</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="btn-primary flex items-center space-x-2"
              >
                <CheckCircle className="w-5 h-5" />
                <span>Submit Application</span>
              </button>
            )}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showThankYou && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-primary/90 backdrop-blur-lg flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-card max-w-md w-full p-8 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-4">
                Thank You!
              </h2>
              <p className="text-white/70 mb-6">
                Your application has been submitted successfully. Our team
                will review your information and contact you within 24
                hours.
              </p>
              <Link
                to="/"
                className="btn-primary inline-flex items-center space-x-2"
              >
                <span>Return to Home</span>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default EligibilityForm