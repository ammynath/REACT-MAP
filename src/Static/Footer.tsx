import React from 'react'


const Footer: React.FC = () => {
  return (
    <footer className='w-full bg-[#313133] text-white py-10 px-6'>
      <div className='max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between gap-10'>

        <div className='flex flex-col gap-3 max-w-[400px]'>
          <h1 className='text-[18px] font-bold'>New to Jumia?</h1>
          <p className='text-sm'>Subscribe to our newsletter to get updates on our latest offers!</p>
          <div className='flex gap-2'>
            <input
              className='w-[200px] h-[40px] px-2 rounded bg-white text-black placeholder:text-gray-600'
              type="email"
              placeholder='📧 Enter E-mail Address'
            />
            <button className='h-[40px] px-4 bg-black rounded text-white text-sm'>Subscribe</button>
          </div>
          <p className='text-xs text-gray-300'>
            I agree to Jumia privacy and cookie policy. You can unsubscribe anytime.<br/>
            <span className='font-bold'>I accept the legal terms</span>
          </p>
        </div>

        {/* App Downloads */}
        <div className='flex flex-col gap-4'>
          <div className='flex items-center gap-2'>
            <img className='w-[30px] h-[30px]' src="https://www.jumia.com.ng/assets_he/favicon.87f00114.ico" alt="App Icon" />
            <div>
              <h2 className='text-sm font-bold'>DOWNLOAD JUMIA FREE APP</h2>
              <p className='text-xs'>Get Access To Exclusive Offers.</p>
            </div>
          </div>

          <div className='flex gap-4 items-center'>
           
            <div className='text-xs'>
              Download on the <br/><span className='font-bold'>App Store</span>
            </div>

            <img className='w-[40px] h-[40px]' src="https://img.icons8.com/?size=100&id=22988&format=png&color=000000" alt="Google Play" />
            <div className='text-xs'>
              Get it on <br/><span className='font-bold'>Google Play</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;