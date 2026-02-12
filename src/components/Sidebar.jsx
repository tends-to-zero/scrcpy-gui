import React from 'react'
import Devices from './Devices'

const Sidebar = ({devices, selectedDevice, setSelectedDevice}) => {
  return (
    <div className='bg-sidebar-background w-full md:w-1/4 min-h-auto md:min-h-screen p-3 md:p-4 border-b md:border-b-0 md:border-r border-foreground overflow-y-auto'>
      <div className='flex justify-between items-center border-b border-foreground pb-3 mb-4'>
        <h1 className='text-base md:text-lg font-semibold'>Connected devices</h1>
        <h1 className='bg-primary px-3 py-1 rounded-lg text-xs md:text-sm'>{devices.length}</h1>
      </div>
      <div className='space-y-2 md:space-y-3'>
        {devices.map(device => (
          <Devices key={device.id} device={device} isSelected={selectedDevice?.id === device.id} onSelect={setSelectedDevice} />
        ))}
      </div>
    </div>
  )
}

export default Sidebar
