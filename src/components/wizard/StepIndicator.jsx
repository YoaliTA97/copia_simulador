import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function StepIndicator({ steps, currentStep, onStepClick }) {
  return (
    <div className="flex flex-wrap justify-center gap-2 md:gap-4 px-4">
      {steps.map((step, index) => {
        const isCompleted = index < currentStep
        const isActive = index === currentStep
        const isClickable = index <= currentStep

        return (
          <motion.div
            key={step.id}
            className={`relative flex flex-col items-center ${
              isClickable ? 'cursor-pointer' : 'cursor-not-allowed'
            }`}
            onClick={() => isClickable && onStepClick(index)}
            whileHover={isClickable ? { scale: 1.05 } : {}}
            whileTap={isClickable ? { scale: 0.95 } : {}}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            {/* ========== CONNECTOR LINE ========== */}
            {index < steps.length - 1 && (
              <div className="hidden md:block absolute top-8 left-full w-16 h-0.5 bg-industrial-600">
                <motion.div
                  className="h-full bg-gradient-to-r from-teseo-500 to-tech-500"
                  initial={{ width: 0 }}
                  animate={{
                    width: isCompleted ? '100%' : isActive ? '50%' : '0%'
                  }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                />
              </div>
            )}

            {/* ========== STEP CIRCLE ========== */}
            <motion.div
              className={`
                relative w-16 h-16 rounded-full border-2 flex items-center justify-center mb-3
                transition-all duration-300
                ${
                  isCompleted
                    ? 'bg-success-500 border-success-500 text-white'
                    : isActive
                    ? 'bg-teseo-500 border-teseo-500 text-white neon-glow'
                    : 'bg-industrial-800 border-industrial-600 text-industrial-400'
                }
              `}
              animate={
                isActive
                  ? {
                      boxShadow: [
                        '0 0 5px rgba(139, 92, 246, 0.5)',
                        '0 0 20px rgba(139, 92, 246, 0.8)',
                        '0 0 5px rgba(139, 92, 246, 0.5)'
                      ]
                    }
                  : {}
              }
              transition={{ duration: 2, repeat: isActive ? Infinity : 0 }}
            >
              {isCompleted ? (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Check size={24} />
                </motion.div>
              ) : (
                <span className="text-2xl">{step.icon}</span>
              )}

              {/* Active indicator ring */}
              {isActive && !isCompleted && (
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-teseo-400"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </motion.div>

            {/* ========== STEP INFO ========== */}
            <div className="text-center max-w-24">
              <motion.h3
                className={`
                  text-sm font-semibold mb-1 transition-colors duration-300
                  ${
                    isCompleted
                      ? 'text-success-400'
                      : isActive
                      ? 'text-white'
                      : 'text-industrial-400'
                  }
                `}
                animate={
                  isActive
                    ? {
                        textShadow: [
                          '0 0 0px rgba(139, 92, 246, 0)',
                          '0 0 10px rgba(139, 92, 246, 0.8)',
                          '0 0 0px rgba(139, 92, 246, 0)'
                        ]
                      }
                    : {}
                }
                transition={{ duration: 2, repeat: isActive ? Infinity : 0 }}
              >
                {step.title}
              </motion.h3>
              <p
                className={`
                  text-xs transition-colors duration-300 hidden md:block
                  ${
                    isCompleted
                      ? 'text-success-300'
                      : isActive
                      ? 'text-industrial-200'
                      : 'text-industrial-500'
                  }
                `}
              >
                {step.subtitle}
              </p>
            </div>

            {/* ========== PROGRESS INDICATOR ========== */}
            {isActive && (
              <motion.div
                className="absolute -bottom-2 w-full h-1 bg-gradient-to-r from-teseo-500 to-tech-500 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            )}
          </motion.div>
        )
      })}
    </div>
  )
}
