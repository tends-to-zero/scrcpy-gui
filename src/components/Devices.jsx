import { Battery, Usb, Wifi } from 'lucide-react'
import React from 'react'

const Devices = ({ device, isSelected, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(device)}
      className={`rounded-lg p-3 space-y-2 cursor-pointer transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${isSelected
          ? 'bg-primary bg-opacity-20 border-2 border-primary shadow-lg shadow-primary/10'
          : 'bg-foreground hover:bg-opacity-90 border-2 border-transparent'
        }`}
    >
      <div className='flex items-center justify-between'>
        <h1 className={`text-base sm:text-lg font-medium ${isSelected ? 'text-white' : ''}`}>{device.name}</h1>
        {device.connection == 'WiFi' ?
          <Wifi size={18} color={isSelected ? 'white' : 'green'} /> :
          <Usb size={18} color={isSelected ? 'white' : 'green'} />
        }
      </div>
      <h1 className={`text-sm ${isSelected ? 'text-white/90' : 'text-text-secondary'}`}>
        {device.connection == 'WiFi' ?
          `${device.id}` :
          `Serial: ${device.id}`
        }
      </h1>
      <div className='flex items-center gap-2'>
        <Battery size={16} color={isSelected ? 'white' : '#64748B'} />
        <h1 className={`text-sm ${isSelected ? 'text-white/90' : 'text-text-secondary'}`}>{device.battery}%</h1>
      </div>
    </div>
  )
}

export default Devices
