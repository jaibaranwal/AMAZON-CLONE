import { useLanguage } from '../context/hooks'

function Footer() {

  const { language } =
    useLanguage()

  const backToTop = () => {

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })

  }

  const footerText = {

    EN: {

      top: 'Back to top',

      know:
        'Get to Know Us',

      connect:
        'Connect with Us',

      money:
        'Make Money with Us',

      help:
        'Let Us Help You',

    },

    HI: {

      top:
        'ऊपर जाएं',

      know:
        'हमारे बारे में जानें',

      connect:
        'हमसे जुड़ें',

      money:
        'हमारे साथ कमाएँ',

      help:
        'हम आपकी मदद करें',

    },

    FR: {

      top:
        'Retour en haut',

      know:
        'À propos de nous',

      connect:
        'Connectez-vous avec nous',

      money:
        'Gagnez de l’argent',

      help:
        'Nous vous aidons',

    },

    ES: {

      top:
        'Volver arriba',

      know:
        'Conócenos',

      connect:
        'Conéctate con nosotros',

      money:
        'Gana dinero con nosotros',

      help:
        'Déjanos ayudarte',

    },

  }

  const text =
    footerText[language]

  return (

    <div className='mt-10'>

      <button
        onClick={backToTop}
        className='w-full bg-[#37475a] hover:bg-[#485769] text-white py-4 text-sm'
      >

        {text.top}

      </button>

      <div className='bg-[#232f3e] text-white px-10 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10'>

        <div>

          <h2 className='font-bold text-lg mb-4'>

            {text.know}

          </h2>

          <ul className='space-y-3 text-sm text-gray-300'>

            <li className='hover:underline cursor-pointer'>
              About Amazon
            </li>

            <li className='hover:underline cursor-pointer'>
              Careers
            </li>

            <li className='hover:underline cursor-pointer'>
              Press Releases
            </li>

            <li className='hover:underline cursor-pointer'>
              Amazon Science
            </li>

          </ul>

        </div>

        <div>

          <h2 className='font-bold text-lg mb-4'>

            {text.connect}

          </h2>

          <ul className='space-y-3 text-sm text-gray-300'>

            <li className='hover:underline cursor-pointer'>
              Facebook
            </li>

            <li className='hover:underline cursor-pointer'>
              Twitter
            </li>

            <li className='hover:underline cursor-pointer'>
              Instagram
            </li>

          </ul>

        </div>

        <div>

          <h2 className='font-bold text-lg mb-4'>

            {text.money}

          </h2>

          <ul className='space-y-3 text-sm text-gray-300'>

            <li className='hover:underline cursor-pointer'>
              Sell on Amazon
            </li>

            <li className='hover:underline cursor-pointer'>
              Become an Affiliate
            </li>

            <li className='hover:underline cursor-pointer'>
              Advertise Your Products
            </li>

            <li className='hover:underline cursor-pointer'>
              Amazon Pay
            </li>

          </ul>

        </div>

        <div>

          <h2 className='font-bold text-lg mb-4'>

            {text.help}

          </h2>

          <ul className='space-y-3 text-sm text-gray-300'>

            <li className='hover:underline cursor-pointer'>
              Your Account
            </li>

            <li className='hover:underline cursor-pointer'>
              Returns Centre
            </li>

            <li className='hover:underline cursor-pointer'>
              Purchase Protection
            </li>

            <li className='hover:underline cursor-pointer'>
              Help
            </li>

          </ul>

        </div>

      </div>

      <div className='bg-[#131a22] text-gray-400 text-sm py-8 flex flex-col items-center gap-4 border-t border-gray-700'>

        <img
          src='https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg'
          alt='amazon'
          className='w-[120px] invert brightness-0'
        />

        <p>

          Conditions of Use &
          Sale | Privacy Notice |
          Interest-Based Ads

        </p>

        <p>

          © 2026 Amazon Clone by
          Ritweek Dubey

        </p>

      </div>

    </div>

  )

}

export default Footer