import './App.css'
import logo from './assets/logo-transparant.png'; // import logo agar dapat dimuat pada tag img
import pp from './assets/pp.png'; // import pp agar dapat dimuat

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function App() {
  return (
    <>
      <header className='px-5 py-5'>
        <nav className='mx-auto flex w-full max-w-7xl items-center justify-between px-10 py-4 border-[0.2px] border-[#d9d9d9] rounded-2xl'>
          
          {/* logo */}
          <img src={logo} className='w-26' alt="logo" />

          {/* // tombol pencarian */}
          <form className='w-full max-w-md'>
            {/* icon search dan tombol cari */}
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined absolute left-3 text-gray-500"
                style={{ fontSize: "21px" }}
              >
                  search
              </span>
              <Input
                type="text"
                placeholder='Cari sertifikat...'
                className='h-10 w-full py-2 pl-10 pr-20'
              />
              <Button
                type='submit'
                className='absolute right-1 h-8 px-4 bg-[#353535]'
              >
                Cari
              </Button>
            </div>
          </form>

          <div className='flex gap-3 items-center'>
            {/* photo profile */}
            <img src={pp} className='w-10 rounded-full' alt="photo profile" />

            {/* nama lengkap akun */}
            <span>Amanda Mahendra</span>
          </div>
        </nav>
      </header>

      <main>
        

      </main>

      <footer>

      </footer>
    </>
  )
}


export default App
