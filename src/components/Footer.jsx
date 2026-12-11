import { profile } from '../data/portfolio'

const currentYear = new Date().getFullYear()

function Footer () {
  return (
    <footer className='py-8 text-center text-gray-500 border-t border-gray-800'>
      <p>
        @ {currentYear} {profile.name}
      </p>
    </footer>
  )
}

export default Footer
