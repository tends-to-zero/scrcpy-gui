import { Play, Save } from 'lucide-react';
import React, { useState } from 'react';
import { invoke } from "@tauri-apps/api/core";

const Header = ({ selectedDevice }) => {
    const [mirroring, setMirroring] = useState(false);
    const [output, setOutput] = useState('');

    const handleStartMirroring = async () => {
        if (!selectedDevice) {
            setOutput("No device selected");
            return;
        }

        setMirroring(true);
        setOutput("Starting mirroring...");

        try {
            const result = await invoke("start_scrcpy", { deviceId: selectedDevice.id });
            setOutput(result);
        } catch (err) {
            console.error(err);
            setOutput("Failed to start mirroring");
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
                <button className='bg-foreground px-4 sm:px-5 py-2 rounded-lg hover:bg-opacity-80 transition text-sm font-medium'>
                    <div className='flex gap-2 items-center justify-center'>
                        <Save size={14} />
                        <h1>Save Profile</h1>
                    </div>
                </button>

                <button
                    className={`bg-primary px-4 sm:px-5 py-2 rounded-lg hover:bg-opacity-80 transition text-sm font-medium ${mirroring ? 'opacity-70 cursor-not-allowed' : ''}`}
                    onClick={handleStartMirroring}
                    disabled={mirroring}
                >
                    <div className='flex gap-2 items-center justify-center'>
                        <Play size={14} />
                        <h1>{mirroring ? "Starting..." : "Start Mirroring"}</h1>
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
