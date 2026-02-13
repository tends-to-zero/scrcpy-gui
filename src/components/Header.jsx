import { Play, Save } from 'lucide-react';
import React, { useState } from 'react';
import { invoke } from "@tauri-apps/api/core";
import { buildScrcpyCommand } from '../lib/optionsData';

const Header = ({ selectedDevice, scrcpyOptions = [], settings = {} }) => {
    const [mirroring, setMirroring] = useState(false);

    const handleStartMirroring = async () => {
        if (!selectedDevice) {
            return;
        }

        setMirroring(true);

        try {
            const flags = buildScrcpyCommand(settings, scrcpyOptions);

            await invoke("start_scrcpy", {
                deviceId: selectedDevice.id,
                options: flags
            });
        } catch (err) {
            console.error(err);
        } finally {
            setMirroring(false);
        }
    };

    return (
        <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4'>
            <div>
                <h1 className='text-2xl sm:text-3xl font-bold'>Configuration</h1>
                <h1 className='text-text-secondary text-sm sm:text-base'>
                    Launch parameter for <span className='text-primary'>{selectedDevice?.name || 'No device selected'}</span>
                </h1>
            </div>

            <div className='flex flex-col sm:flex-row gap-2 w-full sm:w-auto'>
                <button
                    className={`bg-primary px-6 sm:px-8 py-2.5 rounded-lg hover:bg-opacity-90 hover:scale-105 active:scale-95 hover:brightness-110 shadow-lg hover:shadow-primary/20 transition-all duration-200 text-sm font-semibold text-white ${mirroring ? 'opacity-70 cursor-not-allowed' : ''}`}
                    onClick={handleStartMirroring}
                    disabled={mirroring}
                >
                    <div className='flex gap-2 items-center justify-center'>
                        <Play size={16} fill="currentColor" />
                        <span>{mirroring ? "Starting..." : "Start Mirroring"}</span>
                    </div>
                </button>
            </div>

            {/* {output && (
                <p className='text-text-secondary mt-2 text-sm'>{output}</p>
            )} */}
        </div>
    );
};

export default Header;
