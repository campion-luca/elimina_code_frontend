import logo from '../../../assets/AMAG-logo.png'


const TvPage = () => {

    return (

        <div className="flex h-screen text-sm font-semibold text-neutral-800">

            <div className="w-1/4 bg-blue-600 text-white flex flex-col items-center justify-between">

            {/* PER MODIFICARE IL LOGO , aggiungere "w-full" */}
                <div className="self-start w-4/6">
                    <img src={logo} alt="CADF logo" className="w-full max-w-[700px] object-contain" />
                </div>

                <div className="text-center text-6xl uppercase font-bold mb-10">
                    <p>6 Maggio 2025</p>
                    <p>13:27</p>
                </div>


                <div />
            </div>

            <div className="w-3/4 bg-white">

  <div className="grid grid-cols-2 bg-blue-600 text-white text-lg ps-14 pb-6 pt-10">
    <p className="text-8xl font-bold">Prenotazione</p>
    <p className="text-8xl font-bold ps-25">Sportello</p>
  </div>

  <div className="divide-y text-8xl">
    <div className="grid grid-cols-2 px-7 py-2 odd:bg-gray-200">
      <p className='ms-50'>B 012</p>
      <p className='ms-70'>01</p>
    </div>
    <div className="grid grid-cols-2 px-7 py-2 odd:bg-gray-200">
      <p className='ms-50'>B 012</p>
      <p className='ms-70'>01</p>
    </div>
    <div className="grid grid-cols-2 px-7 py-2 odd:bg-gray-200">
      <p className='ms-50'>B 012</p>
      <p className='ms-70'>01</p>
    </div>
    <div className="grid grid-cols-2 px-7 py-2 odd:bg-gray-200">
      <p className='ms-50'>B 012</p>
      <p className='ms-70'>01</p>
    </div>
    <div className="grid grid-cols-2 px-7 py-2 odd:bg-gray-200">
      <p className='ms-50'>B 012</p>
      <p className='ms-70'>01</p>
    </div>
    <div className="grid grid-cols-2 px-7 py-2 odd:bg-gray-200">
      <p className='ms-50'>B 012</p>
      <p className='ms-70'>01</p>
    </div>
    <div className="grid grid-cols-2 px-7 py-2 odd:bg-gray-200">
      <p className='ms-50'>B 012</p>
      <p className='ms-70'>01</p>
    </div>
  </div>
</div>


        </div>
    )
}


export default TvPage;