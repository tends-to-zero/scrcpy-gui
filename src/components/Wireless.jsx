import { Wifi } from 'lucide-react';
import { invoke } from "@tauri-apps/api/core";
import React, { useState } from 'react';

const Wireless = () => {
    const [ip, setIp] = useState('');
    const [port, setPort] = useState('');
    const [loading, setLoading] = useState(false);
    const [output, setOutput] = useState('');

    // Called when Connect button is pressed
    async function oneConnectPress() {
        if (!ip || !port) {
            setOutput("Please enter both IP and Port");
            return;
        }

        setLoading(true);
        setOutput("Connecting...");

        try {
            const result = await invoke("adb_connect", { ip, port });
            setOutput(result);
        } catch (err) {
            console.error(err);
            setOutput("Failed to connect");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className='w-full bg-foreground rounded-lg p-3 md:p-4'>
            <div className='flex gap-3 items-center mb-5'>
                <Wifi size={20} color='blue' />
                <h1 className='text-base md:text-lg font-semibold'>Wireless debugging</h1>
            </div>

            <div className='mb-4'>
                <h1 className='mb-2 text-xs md:text-sm font-medium'>IP:PORT</h1>
                <div className='flex flex-col md:flex-row gap-2'>
                    <input
                        className='bg-background flex-1 p-2 md:p-2.5 rounded-lg text-xs md:text-sm w-full'
                        placeholder='192.168.1.100'
                        name='ip'
                        value={ip}
                        onChange={e => setIp(e.target.value)}
                    />
                    <input 
                        className='bg-background w-full md:w-20 p-2 md:p-2.5 rounded-lg text-xs md:text-sm' 
                        placeholder='5555'
                        name='port'
                        value={port}
                        onChange={e => setPort(e.target.value)}
                    />
                </div>
            </div>

            <div className='flex flex-col md:flex-row gap-2 mb-4'>
                <button
                    className='bg-primary/30 px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium hover:bg-primary/40 transition w-full md:w-auto'
                    onClick={oneConnectPress}
                    disabled={loading}
                >
                    {loading ? "Connecting..." : "Connect IP"}
                </button>
                <button
                    className='bg-background px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium hover:bg-foreground transition w-full md:w-auto'
                    onClick={() => setOutput("QR scan not implemented yet")}
                >
                    Scan QR
                </button>
            </div>

            {output && (
                <div className='bg-background p-2 rounded text-xs md:text-sm mb-2'>
                    {`LOG: ${output}`}
                </div>
            )}

            <p className='text-text-secondary text-xs md:text-sm leading-relaxed'>
                Ensure both devices are on the same network. Android 11+ is recommended for wireless pairing.
            </p>
        </div>
    );
};

export default Wireless;
