export const optionsData = [
    { id: 1, label: 'Stay Awake', flag: '--stay-awake', description: 'Keep the device on while scrcpy is running', type: 'toggle' },
    { id: 2, label: 'Always on Top', flag: '--always-on-top', description: 'Make scrcpy window always on top', type: 'toggle' },
    { id: 3, label: 'Show Touches', flag: '--show-touches', description: 'Enable show touches on start', type: 'toggle' },
    { id: 4, label: 'Fullscreen', flag: '--fullscreen', description: 'Start in fullscreen', type: 'toggle' },
    { id: 5, label: 'Turn Screen Off', flag: '--turn-screen-off', description: 'Turn device screen off immediately', type: 'toggle' },
    { id: 6, label: 'No Control', flag: '--no-control', description: 'Disable device control (read-only)', type: 'toggle' },
    { id: 7, label: 'Disable Screensaver', flag: '--disable-screensaver', description: 'Disable screensaver while running', type: 'toggle' },
    { id: 8, label: 'No Clipboard Autosync', flag: '--no-clipboard-autosync', description: 'Disable automatic clipboard sync', type: 'toggle' },
    { id: 9, label: 'Power Off on Close', flag: '--power-off-on-close', description: 'Turn device screen off when closing', type: 'toggle' },
    { id: 10, label: 'OTG Mode', flag: '--otg', description: 'Run in HID keyboard/mouse mode (USB only)', type: 'toggle' },
];

export const buildScrcpyCommand = (settings, selectedOptions) => {
    let flags = [];

    // Add toggle options from advanced settings
    selectedOptions.forEach(opt => {
        if (opt.enabled) {
            flags.push(opt.flag);
        }
    });

    // Resolution (Max Size)
    const resolutionMap = {
        '360p': '360',
        '720p': '720',
        '1080p': '1080',
        '1440p': '1440',
        '2K': '1440',
        '4K': '2160'
    };
    if (settings.resolution && settings.resolution !== 'Default' && resolutionMap[settings.resolution]) {
        flags.push('-m', resolutionMap[settings.resolution]);
    }

    // Bitrate
    if (settings.bitrate && settings.bitrate !== 'Default') {
        flags.push('-b', settings.bitrate);
    }

    // Audio source and toggle
    if (settings.audio === 'disabled') {
        flags.push('--no-audio');
    } else if (settings.audio === 'enabled') {
        flags.push('--audio-source', 'playback');
    } else if (settings.audio !== 'auto' && settings.audio) {
        flags.push('--audio-source', settings.audio);
    }

    return flags;
};
