import { FiBell, FiX } from 'react-icons/fi'
import { NavLink } from 'react-router-dom'

export default function MobileNav({ isOpen, onClose, navLinks }) {
  return (
    <>
      <button
        type='button'
        onClick={onClose}
        aria-label='Close navigation menu'
        className={`fixed inset-0 z-40 bg-slate-950/45 transition-opacity duration-300 ${
          isOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      />

      <div
        className={`fixed right-0 top-0 z-50 h-full w-72 transform bg-white shadow-2xl transition-transform duration-300 dark:bg-slate-900 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className='flex h-16 items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800'>
          <div className='text-lg font-semibold text-slate-900 dark:text-white'>
            Menu
          </div>
          <button
            onClick={onClose}
            className='rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
            aria-label='Close menu'
          >
            <FiX className='h-5 w-5' />
          </button>
        </div>

        <ul className='flex flex-col gap-1 px-4 pt-4'>
          {navLinks.map(link => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `block rounded-lg px-4 py-2.5 text-sm font-medium transition duration-200 ${
                    isActive
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className='absolute inset-x-0 bottom-0 border-t border-slate-200 p-5 dark:border-slate-800 space-y-3'>
          <button
            className='w-full flex items-center justify-center gap-2 rounded-lg p-2.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
            aria-label='Notifications'
          >
            <FiBell className='h-5 w-5' />
            <span className='text-sm font-medium'>Notifications</span>
          </button>
          <button
            className='w-full flex items-center justify-center h-10 rounded-lg bg-gradient-to-br from-orange-400 to-pink-500 text-white font-semibold text-sm hover:ring-2 hover:ring-offset-2 hover:ring-blue-500 dark:ring-offset-slate-950 transition-all'
            aria-label='Profile'
          >
            M - Profile
          </button>
        </div>
      </div>
    </>
  )
}
