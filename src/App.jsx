import React, { useState, useEffect, useRef, useMemo } from 'react';

const APP_TITLE = "WA Archive Chat Viewer & Analytics";

// Preloaded Mock Chat Data representing a lively 5-day group conversation
const MOCK_CHAT_TEXT = `[12/10/2025, 10:15:22] Messages and calls are end-to-end encrypted. No one outside of this chat, not even WhatsApp, can read or listen to them.
[12/10/2025, 10:16:05] Sarah (Designer): Hey guys! Have we started planning Alex's surprise birthday party? 🎉
[12/10/2025, 10:17:12] John (Product Manager): Not yet, but we absolutely should! His birthday is on the 20th, so we have just over a week.
[12/10/2025, 10:18:40] Emily (Coordinator): Count me in! I can handle the venue and catering. Do we want a cozy dinner or a proper party?
[12/10/2025, 10:20:15] Sarah (Designer): Definitely a party! I've been sketching out some theme ideas. Look at this mood board draft I put together:
[12/10/2025, 10:21:00] Sarah (Designer): moodboard_concept.png <attached: moodboard_concept.png>
[12/10/2025, 10:22:30] John (Product Manager): Wow, Sarah! That neon synthwave theme looks absolutely gorgeous! Alex will love it. 🚀
[12/10/2025, 10:25:12] Emily (Coordinator): It's perfect! Let me check if the Retro Arcade Bar downtown is free next Saturday.
[12/10/2025, 11:02:45] Alex (Dev): Hey team! What are you all working on in this secret group chat? Wait, why am I in this group? 😂
[12/10/2025, 11:03:15] John (Product Manager): Wait, who added Alex?! 💀
[12/10/2025, 11:04:00] Emily (Coordinator): Oh my god, sorry! I clicked the wrong contact when creating the group. Let me remove him quickly!
[12/10/2025, 11:04:30] Emily (Coordinator) removed Alex (Dev)
[12/10/2025, 11:05:05] John (Product Manager): Phew, that was close! Let's make sure we don't do that again.
[13/10/2025, 09:30:15] Emily (Coordinator): Good news! I booked the Retro Arcade Bar for Saturday night (Oct 18th) from 8 PM to midnight. 🕹️
[13/10/2025, 09:32:40] Sarah (Designer): Yay! You're a star, Emily! I'll start designing the digital invitations.
[13/10/2025, 14:15:00] John (Product Manager): Great. I will order the customized arcade-themed cake. What flavor should we get?
[13/10/2025, 14:16:30] Sarah (Designer): Chocolate fudge is his absolute favorite. No contest. 🍫
[13/10/2025, 14:18:10] Emily (Coordinator): Agreed! I also sent over a quick voice note with the catering options. Let me know what you think:
[13/10/2025, 14:18:55] Emily (Coordinator): catering_voice_note.opus <attached: catering_voice_note.opus>
[14/10/2025, 11:45:22] John (Product Manager): The voice note sounds perfect. Let's go with the Slider Platters and Loaded Fries. Everyone loves comfort food while playing arcade games!
[14/10/2025, 12:00:10] Sarah (Designer): Agreed. Here's the final invitation design! Let me know if we need any edits:
[14/10/2025, 12:01:05] Sarah (Designer): arcade_invitation.png <attached: arcade_invitation.png>
[14/10/2025, 12:02:40] Emily (Coordinator): This looks professional! I'll send this to everyone (except Alex, obviously).
[15/10/2025, 16:30:12] John (Product Manager): Hey team, remember to tell everyone to arrive by 7:45 PM. Alex thinks he's just meeting me for a casual drink at 8:00 PM. We need to be fully set up before then!
[15/10/2025, 16:32:00] Emily (Coordinator): Yes, I've stressed that in the invitations. No late arrivals!
[16/10/2025, 19:15:45] Sarah (Designer): I just printed the posters and props. They look amazing. Can't wait! 🎉🕹️✨
[16/10/2025, 19:17:20] John (Product Manager): Awesome work, team. Let's make this the best birthday ever!`;

// High-Fidelity SVG embedded assets for preloaded media
const MOCK_MEDIA_MAP = {
  "moodboard_concept.png": {
    type: "image",
    url: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'><defs><linearGradient id='g1' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' stop-color='%23ff007f'/><stop offset='100%' stop-color='%237f00ff'/></linearGradient></defs><rect width='100%' height='100%' fill='%230b0f19'/><rect x='20' y='20' width='360' height='260' rx='10' fill='none' stroke='url(%23g1)' stroke-width='3'/><text x='50%25' y='35%25' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-family='sans-serif' font-size='20' font-weight='bold'>NEON SYNTHWAVE VIBES</text><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2300ffff' font-family='monospace' font-size='14'>#ff007f • #7f00ff • #00ffff</text><text x='50%25' y='65%25' dominant-baseline='middle' text-anchor='middle' fill='%238888aa' font-family='sans-serif' font-size='11'>Neon signboards, dark wood tables, retro cabs</text><circle cx='130' cy='220' r='18' fill='%23ff007f'/><circle cx='200' cy='220' r='18' fill='%237f00ff'/><circle cx='270' cy='220' r='18' fill='%2300ffff'/></svg>",
    fileName: "moodboard_concept.png"
  },
  "arcade_invitation.png": {
    type: "image",
    url: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'><defs><linearGradient id='g2' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='%231f1c2c'/><stop offset='100%' stop-color='%23928dab'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23g2)'/><rect x='15' y='15' width='370' height='270' rx='8' fill='none' stroke='%2300ffcc' stroke-width='2' stroke-dasharray='5 5'/><text x='50%25' y='30%25' dominant-baseline='middle' text-anchor='middle' fill='%2300ffcc' font-family='monospace' font-size='24' font-weight='bold'>LEVEL 30 UNLOCKED</text><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-family='sans-serif' font-size='18' font-weight='bold'>Alex's Birthday Party</text><text x='50%25' y='65%25' dominant-baseline='middle' text-anchor='middle' fill='%23ffea00' font-family='sans-serif' font-size='14'>RETRO ARCADE BAR DOWNTOWN</text><text x='50%25' y='80%25' dominant-baseline='middle' text-anchor='middle' fill='%23cccccc' font-family='sans-serif' font-size='12'>Saturday, Oct 18 • 8:00 PM</text></svg>",
    fileName: "arcade_invitation.png"
  },
  "catering_voice_note.opus": {
    type: "audio",
    url: "synthesized",
    fileName: "catering_voice_note.opus",
    duration: "0:05"
  }
};

export default function App() {
  // App States
  const [messages, setMessages] = useState([]);
  const [uploadedMedia, setUploadedMedia] = useState(MOCK_MEDIA_MAP);
  const [chatName, setChatName] = useState("Alex's Surprise Birthday 🎉");
  const [selectedSenders, setSelectedSenders] = useState([]);
  const [primaryUser, setPrimaryUser] = useState("Sarah (Designer)"); // Represents "Me" (Right-Aligned)
  const [searchQuery, setSearchQuery] = useState("");
  const [searchIndex, setSearchIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("chat"); // 'chat' | 'analytics' | 'media'
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [jszipReady, setJszipReady] = useState(false);
  
  // Responsive sidebar drawer state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Custom Synthesized Voice note states
  const [voiceNotePlaying, setVoiceNotePlaying] = useState(false);
  const [voiceNoteProgress, setVoiceNoteProgress] = useState(0);
  const [activeSynthVoice, setActiveSynthVoice] = useState(null);

  // Lightbox view state
  const [lightboxMedia, setLightboxMedia] = useState(null); // {url, type, name}

  // Refs for navigation and layouts
  const chatEndRef = useRef(null);
  const searchResultsRefs = useRef([]);

  // Load JSZip library dynamically to perform fast client-side unzipping
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
    script.async = true;
    script.onload = () => setJszipReady(true);
    script.onerror = () => {
      console.error("Failed to load JSZip from CDN.");
      setErrorMsg("Unable to load ZIP decompression module. You can still view raw .txt files!");
    };
    document.head.appendChild(script);
    
    // Load preloaded mock chat immediately so app is instantly engaging
    const parsedMock = parseChatFile(MOCK_CHAT_TEXT, MOCK_MEDIA_MAP);
    setMessages(parsedMock);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  // Sync default sender selection when messages update
  useEffect(() => {
    if (messages.length > 0) {
      const distinctSenders = Array.from(new Set(messages.map(m => m.sender).filter(s => s !== "System")));
      setSelectedSenders(distinctSenders);
      
      // Auto-detect a smart default for the primary right-aligned sender ("Me")
      if (distinctSenders.length > 0) {
        if (!distinctSenders.includes(primaryUser)) {
          const hasSarah = distinctSenders.find(s => s.toLowerCase().includes("sarah"));
          if (hasSarah) {
            setPrimaryUser(hasSarah);
          } else {
            setPrimaryUser(distinctSenders[0]);
          }
        }
      }
    }
  }, [messages]);

  // Clean up synthesized voices on unmount
  useEffect(() => {
    return () => {
      if (activeSynthVoice) {
        activeSynthVoice.stop();
      }
    };
  }, [activeSynthVoice]);

  // Determine media file type
  const inferTypeFromExtension = (filename) => {
    const ext = filename.split('.').pop().toLowerCase();
    if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext)) return 'image';
    if (['mp4', 'm4v', 'mov', '3gp', 'webm'].includes(ext)) return 'video';
    if (['mp3', 'wav', 'opus', 'ogg', 'm4a', 'aac'].includes(ext)) return 'audio';
    if (['pdf', 'docx', 'xlsx', 'txt', 'zip'].includes(ext)) return 'document';
    return 'other';
  };

  // Fuzzy search helper for mapping attachments in text files to zip files
  const findCloseMatch = (fileName, mediaMap) => {
    const norm = fileName.toLowerCase().replace(/[\s_\-%()]/g, '');
    for (const key of Object.keys(mediaMap)) {
      const keyNorm = key.toLowerCase().replace(/[\s_\-%()]/g, '');
      if (keyNorm.includes(norm) || norm.includes(keyNorm)) {
        return mediaMap[key];
      }
    }
    return null;
  };

  // Custom regular expression based WhatsApp format parser
  const parseChatFile = (text, mediaMap) => {
    const lines = text.split('\n');
    const parsedMessages = [];
    let currentId = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      // Regex 1: iOS format [12/10/2025, 10:15:22] Sender Name: message
      const iosMatch = line.match(/^\[(\d{1,2}[\/\.\-]\d{1,2}[\/\.\-]\d{2,4}),\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[APap][Mm])?)\]\s+([^:]+):\s*(.*)$/);
      // Regex 2: Android format 12/10/2025, 10:15 - Sender Name: message
      const androidMatch = line.match(/^(\d{1,2}[\/\.\-]\d{1,2}[\/\.\-]\d{2,4}),\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[APap][Mm])?)\s+-\s+([^:]+):\s*(.*)$/);
      
      // Regex 3: iOS System message [12/10/2025, 10:15:22] encrypted etc.
      const iosSysMatch = line.match(/^\[(\d{1,2}[\/\.\-]\d{1,2}[\/\.\-]\d{2,4}),\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[APap][Mm])?)\]\s+(.*)$/);
      // Regex 4: Android System message 12/10/2025, 10:15 - encrypted etc.
      const androidSysMatch = line.match(/^(\d{1,2}[\/\.\-]\d{1,2}[\/\.\-]\d{2,4}),\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[APap][Mm])?)\s+-\s+(.*)$/);

      if (iosMatch) {
        currentId++;
        parsedMessages.push({
          id: currentId,
          dateStr: iosMatch[1],
          timeStr: iosMatch[2],
          sender: iosMatch[3].trim(),
          message: iosMatch[4],
          isSystem: false,
          media: detectAttachment(iosMatch[4], mediaMap)
        });
      } else if (androidMatch) {
        currentId++;
        parsedMessages.push({
          id: currentId,
          dateStr: androidMatch[1],
          timeStr: androidMatch[2],
          sender: androidMatch[3].trim(),
          message: androidMatch[4],
          isSystem: false,
          media: detectAttachment(androidMatch[4], mediaMap)
        });
      } else if (iosSysMatch && !iosSysMatch[3].includes(':')) {
        currentId++;
        parsedMessages.push({
          id: currentId,
          dateStr: iosSysMatch[1],
          timeStr: iosSysMatch[2],
          sender: "System",
          message: iosSysMatch[3],
          isSystem: true
        });
      } else if (androidSysMatch && !androidSysMatch[3].includes(':')) {
        currentId++;
        parsedMessages.push({
          id: currentId,
          dateStr: androidSysMatch[1],
          timeStr: androidSysMatch[2],
          sender: "System",
          message: androidSysMatch[3],
          isSystem: true
        });
      } else {
        // Multi-line message handler: append text to last parsed message
        if (parsedMessages.length > 0) {
          const lastMsg = parsedMessages[parsedMessages.length - 1];
          if (!lastMsg.isSystem) {
            lastMsg.message += "\n" + line;
            // Recheck media in case of attachment keyword falling on new line
            const newlyDetectedMedia = detectAttachment(line, mediaMap);
            if (newlyDetectedMedia) {
              lastMsg.media = newlyDetectedMedia;
            }
          }
        }
      }
    }
    return parsedMessages;
  };

  // Scopes message content to identify image, video, document, or audio payloads
  const detectAttachment = (messageText, mediaMap) => {
    // Regex looking for filename structures with common extensions
    const fileExtRegex = /([\w\-\.]+\.(?:jpg|jpeg|png|gif|webp|mp4|m4v|3gp|mov|ogg|mp3|wav|opus|pdf|docx|xlsx|txt|zip|svg))/i;
    
    let match = messageText.match(/<attached:\s*([^>]+)>/i) || 
                messageText.match(/([\w\-\.]+\.\w+)\s*\(file attached\)/i) ||
                messageText.match(fileExtRegex);

    if (match) {
      const fileName = match[1].trim();
      const mediaObj = mediaMap[fileName.toLowerCase()] || findCloseMatch(fileName, mediaMap);
      
      if (mediaObj) {
        return {
          fileName,
          url: mediaObj.url,
          type: mediaObj.type,
          isMock: mediaObj.url === "synthesized" || mediaObj.url.startsWith("data:")
        };
      } else {
        return {
          fileName,
          url: null,
          type: inferTypeFromExtension(fileName),
          isOmitted: false
        };
      }
    }

    // Capture standard omissions
    if (messageText.includes("Media omitted") || messageText.includes("image omitted") || messageText.includes("video omitted") || messageText.includes("audio omitted")) {
      return {
        fileName: "Media Omitted",
        url: null,
        type: "omitted",
        isOmitted: true
      };
    }

    return null;
  };

  // Client-side ZIP & TXT file upload handler
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsLoading(true);
    setLoadingMessage("Scanning file...");
    setErrorMsg("");
    setIsSidebarOpen(false); // Auto-close drawer on mobile once file is selected

    try {
      const fileName = file.name.toLowerCase();

      if (fileName.endsWith('.zip')) {
        if (!jszipReady) {
          throw new Error("ZIP file decompression library is currently compiling in the background. Please wait a second and retry!");
        }

        setLoadingMessage("Extracting local zip archives...");
        const zip = new window.JSZip();
        const loadedZip = await zip.loadAsync(file);

        // Find primary chat history text file
        let textFile = null;
        let textFileName = "";
        
        for (const [name, entry] of Object.entries(loadedZip.files)) {
          if (!entry.dir && name.toLowerCase().endsWith('.txt') && !name.includes('__MACOSX')) {
            // Prioritize names with '_chat' or select largest txt file in archive
            if (!textFile || name.toLowerCase().includes('_chat') || entry._data.uncompressedSize > textFile._data.uncompressedSize) {
              textFile = entry;
              textFileName = name;
            }
          }
        }

        if (!textFile) {
          throw new Error("No exported WhatsApp chat log (.txt) found within the uploaded zip file.");
        }

        setLoadingMessage("Parsing chat logs offline...");
        const chatText = await textFile.async('text');

        setLoadingMessage("Mapping media attachments...");
        const mediaMap = {};

        for (const [name, entry] of Object.entries(loadedZip.files)) {
          if (!entry.dir && !name.toLowerCase().endsWith('.txt') && !name.includes('__MACOSX')) {
            const blob = await entry.async('blob');
            const cleanName = name.split('/').pop().toLowerCase();
            const url = URL.createObjectURL(blob);
            const type = inferTypeFromExtension(cleanName);

            mediaMap[cleanName] = {
              url,
              type,
              blob,
              fileName: name.split('/').pop()
            };
          }
        }

        const parsed = parseChatFile(chatText, mediaMap);
        setMessages(parsed);
        setUploadedMedia(mediaMap);
        setChatName(textFileName.replace('.txt', '').replace('WhatsApp Chat - ', '').replace('_chat', ''));
        setActiveTab("chat");

      } else if (fileName.endsWith('.txt')) {
        setLoadingMessage("Reading plain text chat file...");
        const reader = new FileReader();

        reader.onload = (event) => {
          const text = event.target.result;
          const parsed = parseChatFile(text, {});
          setMessages(parsed);
          setUploadedMedia({});
          setChatName(file.name.replace('.txt', ''));
          setIsLoading(false);
          setActiveTab("chat");
        };

        reader.onerror = () => {
          throw new Error("Could not read plain text file.");
        };

        reader.readAsText(file);
        return; // wait for FileReader callback
      } else {
        throw new Error("Invalid file format. Please upload a .txt file or a complete exported WhatsApp .zip package.");
      }

      setIsLoading(false);
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || "An error occurred while loading files.");
      setIsLoading(false);
    }
  };

  // Helper: Synthesizes cute sound effect speech pattern for mock audios via Web Audio API
  const playSynthesizedVoiceNote = (onProgress, onEnd) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      
      const ctx = new AudioCtx();
      const duration = 5.0; // seconds
      const startTime = ctx.currentTime;
      
      // Node tree setup
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(120, startTime); // Base frequency A2
      
      // Retro synthesizer speech/singing pitch variance
      osc.frequency.linearRampToValueAtTime(160, startTime + 1.2);
      osc.frequency.linearRampToValueAtTime(110, startTime + 2.5);
      osc.frequency.linearRampToValueAtTime(190, startTime + 3.8);
      osc.frequency.linearRampToValueAtTime(130, startTime + 5.0);
      
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(900, startTime);
      filter.Q.setValueAtTime(6, startTime);
      filter.frequency.linearRampToValueAtTime(1600, startTime + 1.2);
      filter.frequency.linearRampToValueAtTime(500, startTime + 2.5);
      filter.frequency.linearRampToValueAtTime(2200, startTime + 3.8);
      filter.frequency.linearRampToValueAtTime(1000, startTime + 5.0);
      
      gain.gain.setValueAtTime(0.12, startTime);
      // Gating frequency to create realistic vocal syllabic bursts
      for (let t = 0.25; t < duration; t += 0.45) {
        gain.gain.setValueAtTime(0, startTime + t);
        gain.gain.setValueAtTime(0.12, startTime + t + 0.12);
      }
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
      
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
      
      let animFrame;
      const progressTracker = () => {
        const elapsed = ctx.currentTime - startTime;
        if (elapsed < duration) {
          onProgress(elapsed / duration);
          animFrame = requestAnimationFrame(progressTracker);
        } else {
          onProgress(1);
          onEnd();
        }
      };
      
      progressTracker();
      
      return {
        stop: () => {
          try {
            osc.stop();
            ctx.close();
          } catch (_) {}
          cancelAnimationFrame(animFrame);
        }
      };
    } catch (e) {
      console.error("Audio Context failed to run on browser: ", e);
      return null;
    }
  };

  const toggleVoiceNote = () => {
    if (voiceNotePlaying) {
      if (activeSynthVoice) {
        activeSynthVoice.stop();
        setActiveSynthVoice(null);
      }
      setVoiceNotePlaying(false);
      setVoiceNoteProgress(0);
    } else {
      setVoiceNotePlaying(true);
      const synth = playSynthesizedVoiceNote(
        (progress) => setVoiceNoteProgress(progress),
        () => {
          setVoiceNotePlaying(false);
          setVoiceNoteProgress(0);
          setActiveSynthVoice(null);
        }
      );
      if (synth) {
        setActiveSynthVoice(synth);
      } else {
        // Fallback progress simulator
        let simulatedProgress = 0;
        const interval = setInterval(() => {
          simulatedProgress += 0.05;
          if (simulatedProgress >= 1) {
            clearInterval(interval);
            setVoiceNotePlaying(false);
            setVoiceNoteProgress(0);
          } else {
            setVoiceNoteProgress(simulatedProgress);
          }
        }, 250);
      }
    }
  };

  // Switch preloaded chat
  const resetToPreloadedDemo = () => {
    setIsLoading(true);
    setLoadingMessage("Resetting to Sandbox Workspace...");
    setTimeout(() => {
      setMessages(parseChatFile(MOCK_CHAT_TEXT, MOCK_MEDIA_MAP));
      setUploadedMedia(MOCK_MEDIA_MAP);
      setChatName("Alex's Surprise Birthday 🎉");
      setPrimaryUser("Sarah (Designer)");
      setSearchQuery("");
      setIsLoading(false);
    }, 500);
  };

  // Auto-assign colors dynamically for different chat participants
  const getSenderColor = (sender) => {
    let hash = 0;
    for (let i = 0; i < sender.length; i++) {
      hash = sender.charCodeAt(i) + ((hash << 5) - hash);
    }
    const colors = [
      'text-teal-500', 'text-emerald-500', 'text-pink-500', 'text-rose-500',
      'text-orange-500', 'text-amber-500', 'text-sky-500', 'text-blue-500',
      'text-indigo-500', 'text-violet-500', 'text-fuchsia-500', 'text-cyan-500'
    ];
    return colors[Math.abs(hash) % colors.length];
  };

  // Computed distinct senders list
  const distinctSendersList = useMemo(() => {
    return Array.from(new Set(messages.map(m => m.sender).filter(s => s !== "System")));
  }, [messages]);

  // Filters messages based on active query and sender toggles
  const filteredMessages = useMemo(() => {
    return messages.filter(msg => {
      if (msg.isSystem) return true;
      const isSenderMatch = selectedSenders.includes(msg.sender);
      if (!isSenderMatch) return false;
      return true;
    });
  }, [messages, selectedSenders]);

  // Search keyword highlighting indexes tracker
  const searchMatchIds = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase().trim();
    return filteredMessages
      .filter(msg => !msg.isSystem && msg.message.toLowerCase().includes(query))
      .map(msg => msg.id);
  }, [filteredMessages, searchQuery]);

  // Set default scroll when search results highlight changes
  useEffect(() => {
    if (searchMatchIds.length > 0 && searchIndex < searchMatchIds.length) {
      const activeId = searchMatchIds[searchIndex];
      const targetElement = document.getElementById(`msg-${activeId}`);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [searchIndex, searchMatchIds]);

  const handleNextSearch = () => {
    if (searchMatchIds.length === 0) return;
    setSearchIndex((prev) => (prev + 1) % searchMatchIds.length);
  };

  const handlePrevSearch = () => {
    if (searchMatchIds.length === 0) return;
    setSearchIndex((prev) => (prev - 1 + searchMatchIds.length) % searchMatchIds.length);
  };

  // Toggle sender selections
  const toggleSenderFilter = (sender) => {
    setSelectedSenders(prev => 
      prev.includes(sender) ? prev.filter(s => s !== sender) : [...prev, sender]
    );
  };

  const toggleAllSenders = () => {
    if (selectedSenders.length === distinctSendersList.length) {
      setSelectedSenders([]);
    } else {
      setSelectedSenders(distinctSendersList);
    }
  };

  // Parse hour metrics from standard timestamp formats
  const parseHour = (timeStr) => {
    if (!timeStr) return 12;
    const isPm = /pm/i.test(timeStr);
    const isAm = /am/i.test(timeStr);
    const numMatch = timeStr.match(/(\d{1,2}):(\d{2})/);
    if (!numMatch) return 12;
    let hour = parseInt(numMatch[1]);
    if (isPm && hour < 12) hour += 12;
    if (isAm && hour === 12) hour = 0;
    return hour;
  };

  // Math Statistics compilation memo
  const statistics = useMemo(() => {
    if (messages.length === 0) return null;

    const chatMsgs = messages.filter(m => !m.isSystem);
    const totalCount = chatMsgs.length;
    
    // Sender counts
    const senderCounts = {};
    chatMsgs.forEach(m => {
      senderCounts[m.sender] = (senderCounts[m.sender] || 0) + 1;
    });

    // Parse date ranges
    const activeDays = new Set(chatMsgs.map(m => m.dateStr)).size;

    // Hour distribution (0 to 23)
    const hourlyCounts = Array(24).fill(0);
    chatMsgs.forEach(m => {
      const h = parseHour(m.timeStr);
      if (h >= 0 && h < 24) {
        hourlyCounts[h]++;
      }
    });

    // File attachments details
    let totalImages = 0;
    let totalVideos = 0;
    let totalAudios = 0;
    let totalDocs = 0;
    chatMsgs.forEach(m => {
      if (m.media) {
        if (m.media.type === 'image') totalImages++;
        else if (m.media.type === 'video') totalVideos++;
        else if (m.media.type === 'audio') totalAudios++;
        else if (m.media.type === 'document') totalDocs++;
      }
    });

    // Word occurrences analysis (excluding trivial words)
    const stopWords = new Set([
      'the', 'is', 'and', 'to', 'a', 'in', 'of', 'i', 'you', 'it', 'for', 'on', 'this',
      'that', 'with', 'was', 'my', 'but', 'have', 'be', 'are', 'not', 'we', 'at', 'he',
      'she', 'they', 'your', 'me', 'what', 'so', 'can', 'if', 'or', 'me', 'just', 'get', 'like'
    ]);
    const wordCounts = {};
    chatMsgs.forEach(m => {
      const words = m.message.toLowerCase()
        .replace(/[^\w\s]/g, '')
        .split(/\s+/);
      words.forEach(w => {
        if (w.length > 2 && !stopWords.has(w) && isNaN(w)) {
          wordCounts[w] = (wordCounts[w] || 0) + 1;
        }
      });
    });
    const topWords = Object.entries(wordCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);

    // Emoji occurrence analysis
    const emojiRegex = /[\u{1F300}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{2600}-\u{27BF}\u{1F1E0}-\u{1F1FF}]/gu;
    const emojiCounts = {};
    chatMsgs.forEach(m => {
      const foundEmojis = m.message.match(emojiRegex);
      if (foundEmojis) {
        foundEmojis.forEach(em => {
          emojiCounts[em] = (emojiCounts[em] || 0) + 1;
        });
      }
    });
    const topEmojis = Object.entries(emojiCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    return {
      totalCount,
      activeDays,
      senderCounts,
      hourlyCounts,
      topWords,
      topEmojis,
      mediaCount: totalImages + totalVideos + totalAudios + totalDocs,
      breakdown: {
        images: totalImages,
        videos: totalVideos,
        audios: totalAudios,
        docs: totalDocs
      }
    };
  }, [messages]);

  // Scroll to bottom of active conversation list
  const scrollToBottom = () => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Helper formatting dates in bubbles
  const renderMessageText = (text, msgId) => {
    if (!searchQuery.trim()) return text;
    const query = searchQuery.trim();
    const parts = text.split(new RegExp(`(${escapeRegExp(query)})`, 'gi'));
    const isCurrentMatchInFocus = searchMatchIds[searchIndex] === msgId;

    return (
      <span>
        {parts.map((part, i) => 
          part.toLowerCase() === query.toLowerCase() ? (
            <mark 
              key={i} 
              className={`${isCurrentMatchInFocus ? 'bg-orange-400 text-black font-semibold' : 'bg-yellow-200 text-black'} rounded px-0.5 transition-all duration-300`}
            >
              {part}
            </mark>
          ) : part
        )}
      </span>
    );
  };

  const escapeRegExp = (string) => {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  };

  // Dynamic sticky date label generator
  const getDisplayDateLabel = (dateStr) => {
    try {
      // Normalizes date formatted by Slash, Dot, or Hyphens
      const normalized = dateStr.replace(/[\.\-]/g, '/');
      const parts = normalized.split('/');
      if (parts.length !== 3) return dateStr;
      
      let day = parseInt(parts[0]);
      let month = parseInt(parts[1]) - 1;
      let year = parseInt(parts[2]);
      if (year < 100) year += 2000;

      const dateObj = new Date(year, month, day);
      if (isNaN(dateObj.getTime())) return dateStr;

      // Custom formatting standard
      const today = new Date();
      const yesterday = new Date();
      yesterday.setDate(today.getDate() - 1);

      if (dateObj.toDateString() === today.toDateString()) {
        return "Today";
      } else if (dateObj.toDateString() === yesterday.toDateString()) {
        return "Yesterday";
      } else {
        return dateObj.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      }
    } catch (e) {
      return dateStr;
    }
  };

  // Beautiful SVG Wallpaper for WhatsApp styling background
  const svgPattern = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='%239C92AC' fill-opacity='0.04'%3E%3Cpath fill-rule='evenodd' d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm1-61c3.16 0 5.72-2.56 5.72-5.72 0-3.16-2.56-5.72-5.72-5.72-3.16 0-5.72 2.56-5.72 5.72 0 3.16 2.56 5.72 5.72 5.72zm37 19c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zM24 53c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm44 2c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm-45 4a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm34 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'/%3E%3C/g%3E%3C/svg%3E")`;

  // Filter messages for Media Gallery view
  const mediaGalleryList = useMemo(() => {
    return messages
      .filter(m => !m.isSystem && m.media && m.media.url)
      .map(m => ({
        id: m.id,
        sender: m.sender,
        dateStr: m.dateStr,
        media: m.media
      }));
  }, [messages]);

  return (
    <div className={`h-screen flex flex-col font-sans overflow-hidden transition-colors duration-300 ${isDarkMode ? 'bg-[#0b141a] text-[#e9edef]' : 'bg-[#f0f2f5] text-[#111b21]'}`}>
      
      {/* Header Panel - FIXED AT TOP */}
      <header className={`px-4 py-3 flex items-center justify-between border-b shadow-md z-20 shrink-0 transition-colors duration-300 ${isDarkMode ? 'bg-[#111b21] border-[#222e35]' : 'bg-white border-gray-200'}`}>
        <div className="flex items-center space-x-3">
          
          {/* Hamburger Mobile Menu Toggle Button */}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-[#202c33] text-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            aria-label="Toggle Sidebar Menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Logo */}
          <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#00a884] rounded-full flex items-center justify-center text-white shadow-inner shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5.5 w-5.5 sm:h-6 sm:w-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.731-1.456L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 1.975 14.069.953 11.45.953 6.01.953 1.587 5.323 1.585 10.75c-.001 1.696.449 3.353 1.303 4.814L1.97 20.352l4.677-1.198z" />
            </svg>
          </div>
          <div>
            <h1 className="text-sm sm:text-lg font-bold tracking-tight leading-none truncate max-w-[140px] xs:max-w-[200px] sm:max-w-none">{APP_TITLE}</h1>
            <p className="text-[10px] sm:text-xs text-[#00a884] font-medium mt-0.5">Offline Privacy Secured</p>
          </div>
        </div>

        {/* Global Toolbar */}
        <div className="flex items-center space-x-1.5 sm:space-x-3">
          {/* Preset Reset Button */}
          <button 
            onClick={resetToPreloadedDemo}
            className={`text-[10px] sm:text-xs px-2 sm:px-3 py-1.5 rounded-full font-semibold transition-all ${isDarkMode ? 'bg-[#202c33] hover:bg-[#2a3942] text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'}`}
            title="Reload sandbox simulation workspace"
          >
            🔄 <span className="hidden xs:inline">Reset Demo</span>
          </button>

          {/* Theme Toggler */}
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-1.5 sm:p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-[#202c33]' : 'hover:bg-gray-100'}`}
            title={isDarkMode ? "Toggle Light Mode" : "Toggle Dark Mode"}
          >
            {isDarkMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364-4.364l-.707.707M6.343 17.657l-.707.707m2.828 0l-.707-.707m12.728-12.728l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 text-indigo-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Main Workspace Layout with responsive scrolling container */}
      <div className="flex-1 flex flex-row overflow-hidden relative">
        
        {/* Responsive Mobile Drawer Backdrop */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-30 md:hidden transition-opacity duration-300"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Sidebar Panel - Sliding Drawer on mobile/tablet, Fixed on desktop */}
        <aside className={`
          fixed md:static inset-y-0 left-0 z-40 w-72 sm:w-80 border-r flex flex-col shrink-0 transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          ${isDarkMode ? 'bg-[#111b21] border-[#222e35]' : 'bg-white border-gray-200'}
        `}>
          
          {/* Drawer Close Button (Visible on mobile/tablet drawer) */}
          <div className="flex items-center justify-between p-4 border-b border-[#222e35] md:hidden shrink-0">
            <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">Control Panel</span>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="p-1.5 rounded-lg hover:bg-[#202c33]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* File Upload Zone */}
          <div className="p-4 border-b border-[#222e35] shrink-0">
            <label className="block text-xs font-semibold text-[#00a884] uppercase tracking-wider mb-2">Upload Archive File</label>
            <div className={`relative border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all hover:border-[#00a884] ${isDarkMode ? 'border-[#2a3942] hover:bg-[#202c33]' : 'border-gray-200 hover:bg-gray-50'}`}>
              <input 
                type="file" 
                accept=".txt, .zip"
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
              />
              <div className="space-y-1">
                <span className="text-xl sm:text-2xl block">📂</span>
                <p className="text-xs sm:text-sm font-semibold">Drop WhatsApp Zip / Txt</p>
                <p className="text-[10px] text-gray-400 leading-tight">Processed fully offline in memory</p>
              </div>
            </div>
            
            {/* Active Archive Info card */}
            {messages.length > 0 && (
              <div className={`mt-3 p-3 rounded-lg border text-xs leading-relaxed ${isDarkMode ? 'bg-[#202c33] border-[#2d3b45]' : 'bg-blue-50 border-blue-100 text-blue-900'}`}>
                <div className="font-bold mb-1 truncate">🗄️ {chatName}</div>
                <div>Loaded: <span className="font-semibold">{messages.length}</span> messages</div>
                <div className="truncate">Me (Right): <span className="font-bold text-teal-500">{primaryUser}</span></div>
              </div>
            )}
          </div>

          {/* Filtering & Navigation Controls (Scrollable) */}
          <div className="flex-1 overflow-y-auto p-4 space-y-5">
            
            {/* Choose Right-Aligned User */}
            {distinctSendersList.length > 0 && (
              <div className="pb-4 border-b border-[#222e35]">
                <label className="block text-xs font-semibold text-[#00a884] uppercase tracking-wider mb-2">Identify 'Me' (Right Aligned)</label>
                <select
                  value={primaryUser}
                  onChange={(e) => setPrimaryUser(e.target.value)}
                  className={`w-full p-2 rounded-lg text-xs outline-none border transition-all font-semibold ${isDarkMode ? 'bg-[#202c33] border-[#2d3b45] text-white focus:border-[#00a884]' : 'bg-white border-gray-300 text-gray-800 focus:border-[#00a884]'}`}
                >
                  {distinctSendersList.map((sender) => (
                    <option key={sender} value={sender}>{sender}</option>
                  ))}
                </select>
                <p className="text-[10px] text-gray-400 mt-1.5 leading-relaxed">Changes which participant aligns to the right as your own outgoing messages.</p>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-[#00a884] uppercase tracking-wider">Group Senders</label>
                <button 
                  onClick={toggleAllSenders}
                  className="text-xs text-teal-400 hover:underline"
                >
                  {selectedSenders.length === distinctSendersList.length ? "Deselect All" : "Select All"}
                </button>
              </div>
              
              <div className="max-h-52 overflow-y-auto space-y-1.5">
                {distinctSendersList.length === 0 ? (
                  <p className="text-xs text-gray-400">No active senders identified.</p>
                ) : (
                  distinctSendersList.map((sender) => {
                    const isSelected = selectedSenders.includes(sender);
                    return (
                      <label 
                        key={sender} 
                        className={`flex items-center space-x-2 p-1.5 rounded-lg cursor-pointer text-xs transition-colors hover:bg-opacity-10 ${isDarkMode ? 'hover:bg-white' : 'hover:bg-black'}`}
                      >
                        <input 
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSenderFilter(sender)}
                          className="rounded text-[#00a884] focus:ring-[#00a884] h-3.5 w-3.5"
                        />
                        <span className={`font-semibold truncate ${getSenderColor(sender)}`}>{sender}</span>
                      </label>
                    );
                  })
                )}
              </div>
            </div>

            {/* Privacy Shield Info */}
            <div className={`p-3 rounded-xl border space-y-1.5 ${isDarkMode ? 'bg-[#222e35] bg-opacity-40 border-[#2d3b45]' : 'bg-green-50 bg-opacity-40 border-green-100 text-green-950'}`}>
              <div className="flex items-center space-x-1.5 text-xs font-bold text-[#00a884]">
                <span>🛡️</span>
                <span>Security Assurance</span>
              </div>
              <p className="text-[10px] sm:text-[11px] leading-relaxed opacity-80">
                All logs and image assets remain offline inside your browser sandbox. No telemetry or chat data is transmitted to external servers.
              </p>
            </div>
          </div>
        </aside>

        {/* Core Workspace Right */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          
          {/* Responsive Navigation & Action Tabs Panel */}
          <div className={`border-b shrink-0 flex flex-col xs:flex-row xs:items-center justify-between ${isDarkMode ? 'bg-[#111b21] border-[#222e35]' : 'bg-[#f0f2f5] border-gray-200'}`}>
            
            {/* Scrollable Tab Controls for narrow viewports */}
            <nav className="flex overflow-x-auto scrollbar-none whitespace-nowrap px-2">
              <button 
                onClick={() => setActiveTab("chat")}
                className={`py-3 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-all shrink-0 ${activeTab === 'chat' ? 'border-[#00a884] text-[#00a884]' : 'border-transparent text-gray-400 hover:text-gray-300'}`}
              >
                💬 Chat Log View
              </button>
              <button 
                onClick={() => setActiveTab("analytics")}
                className={`py-3 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-all shrink-0 ${activeTab === 'analytics' ? 'border-[#00a884] text-[#00a884]' : 'border-transparent text-gray-400 hover:text-gray-300'}`}
              >
                📊 Deep Analytics
              </button>
              <button 
                onClick={() => setActiveTab("media")}
                className={`py-3 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-all shrink-0 ${activeTab === 'media' ? 'border-[#00a884] text-[#00a884]' : 'border-transparent text-gray-400 hover:text-gray-300'}`}
              >
                🖼️ Media Gallery ({mediaGalleryList.length})
              </button>
            </nav>

            {/* Quick Action Buttons for Chat Log View (Adapts layout on Mobile) */}
            {activeTab === 'chat' && (
              <div className="flex items-center justify-between xs:justify-end space-x-2 px-3 pb-2 xs:pb-0 xs:py-1.5 shrink-0 border-t xs:border-t-0 border-[#222e35]">
                {/* Search Bar */}
                <div className="relative flex items-center flex-1 xs:flex-none">
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setSearchIndex(0);
                    }}
                    placeholder="Search words..."
                    className={`w-full xs:w-36 sm:w-48 pl-7 pr-12 py-1.5 rounded-lg text-xs outline-none border transition-all ${isDarkMode ? 'bg-[#202c33] border-[#2d3b45] focus:border-[#00a884] text-white' : 'bg-white border-gray-300 focus:border-[#00a884] text-gray-800'}`}
                  />
                  <span className="absolute left-2.5 text-gray-400 text-xs">🔍</span>
                  
                  {/* Search navigation keys inside bar */}
                  {searchQuery.trim() && searchMatchIds.length > 0 && (
                    <div className="absolute right-1 flex items-center space-x-0.5 bg-[#111b21] rounded py-0.5 px-1 text-[9px] text-white">
                      <span>{searchIndex + 1}/{searchMatchIds.length}</span>
                      <button onClick={handlePrevSearch} className="hover:text-teal-400 font-bold p-0.5" title="Previous text match">▲</button>
                      <button onClick={handleNextSearch} className="hover:text-teal-400 font-bold p-0.5" title="Next text match">▼</button>
                    </div>
                  )}
                </div>

                <button 
                  onClick={scrollToBottom}
                  className={`p-1.5 sm:p-2 rounded-lg text-xs font-semibold shrink-0 ${isDarkMode ? 'bg-[#202c33] text-gray-300 hover:bg-[#2a3942]' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                  title="Scroll directly to newest message"
                >
                  ⬇️ <span className="hidden sm:inline">Bottom</span>
                </button>
              </div>
            )}
          </div>

          {/* Full Screen Loading Indicator overlay */}
          {isLoading && (
            <div className="absolute inset-0 bg-black bg-opacity-70 z-30 flex flex-col items-center justify-center space-y-4">
              <div className="animate-spin rounded-full h-10 w-10 border-4 border-t-transparent border-[#00a884]"></div>
              <p className="text-xs sm:text-sm font-semibold text-white tracking-wide">{loadingMessage}</p>
            </div>
          )}

          {/* Tab Screen Content Panels */}
          <div className="flex-1 overflow-hidden relative">

            {/* TAB A: Chat Timeline Log Screen */}
            {activeTab === 'chat' && (
              <div 
                className="w-full h-full overflow-y-auto px-2 sm:px-4 py-4 space-y-4 flex flex-col relative"
                style={{ backgroundImage: svgPattern }}
              >
                {filteredMessages.length === 0 ? (
                  <div className="m-auto max-w-sm text-center p-6 rounded-2xl bg-black bg-opacity-40 border border-gray-800 space-y-2">
                    <span className="text-3xl sm:text-4xl">💭</span>
                    <h3 className="text-xs sm:text-sm font-semibold">No Messages Found</h3>
                    <p className="text-[11px] text-gray-400 leading-relaxed">
                      Toggle active filter senders on the panel or check the search field syntax.
                    </p>
                  </div>
                ) : (
                  filteredMessages.map((msg, idx) => {
                    const showDateHeader = idx === 0 || msg.dateStr !== filteredMessages[idx - 1].dateStr;
                    const isCurrentUser = msg.sender === primaryUser;
                    
                    // Responsive message bubble colors
                    const bubbleColor = isDarkMode 
                      ? (isCurrentUser ? 'bg-[#005c4b] text-white' : 'bg-[#202c33] text-[#e9edef]')
                      : (isCurrentUser ? 'bg-[#d9fdd3] text-[#111b21]' : 'bg-white text-[#111b21]');

                    if (msg.isSystem) {
                      return (
                        <div key={msg.id} className="w-full flex justify-center my-1">
                          <div className={`px-3 py-1 rounded-md text-[10px] sm:text-[11px] shadow-sm max-w-[90%] sm:max-w-md text-center border font-medium ${isDarkMode ? 'bg-[#182229] border-[#222e35] text-[#8696a0]' : 'bg-[#ffeecd] border-yellow-200 text-yellow-900'}`}>
                            🛡️ {msg.message}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div key={msg.id} id={`msg-${msg.id}`}>
                        
                        {/* Day Group Date Banner separator */}
                        {showDateHeader && (
                          <div className="w-full flex justify-center my-3">
                            <span className={`px-3 sm:px-4 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-xs font-semibold uppercase tracking-wide shadow-sm border ${isDarkMode ? 'bg-[#182229] border-[#2d3b45] text-teal-400' : 'bg-gray-200 border-gray-300 text-gray-700'}`}>
                              {getDisplayDateLabel(msg.dateStr)}
                            </span>
                          </div>
                        )}

                        {/* Interactive Message Bubble */}
                        <div className={`w-full flex ${isCurrentUser ? 'justify-end' : 'justify-start'} my-0.5`}>
                          <div className={`max-w-[85%] sm:max-w-[70%] rounded-2xl px-3 py-2 relative shadow ${bubbleColor} rounded-tl-none`}>
                            
                            {/* Sender Name label */}
                            {!isCurrentUser && (
                              <p className={`text-[10px] sm:text-xs font-bold mb-1 ${getSenderColor(msg.sender)}`}>
                                {msg.sender}
                              </p>
                            )}

                            {/* Media content previews */}
                            {msg.media && (
                              <div className="mb-2 max-w-full rounded-xl overflow-hidden shadow-inner border border-black border-opacity-10">
                                {msg.media.type === 'image' && (
                                  <img 
                                    src={msg.media.url || "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100'><rect width='100%25' height='100%25' fill='%23333'/><text x='50%25' y='50%25' fill='white' dominant-baseline='middle' text-anchor='middle'>Omitted</text></svg>"}
                                    alt={msg.media.fileName}
                                    className="max-h-56 sm:max-h-72 object-cover cursor-pointer hover:scale-[1.01] transition-transform duration-300 w-full"
                                    onClick={() => setLightboxMedia({
                                      url: msg.media.url,
                                      type: 'image',
                                      name: msg.media.fileName
                                    })}
                                  />
                                )}

                                {msg.media.type === 'video' && (
                                  <video 
                                    src={msg.media.url} 
                                    controls 
                                    className="max-h-56 sm:max-h-72 object-cover w-full"
                                  />
                                )}

                                {msg.media.type === 'audio' && (
                                  msg.media.url === 'synthesized' ? (
                                    <div className={`p-2.5 sm:p-3 rounded-lg flex items-center space-x-2.5 w-56 sm:w-64 max-w-full ${isDarkMode ? 'bg-[#182229]' : 'bg-gray-100'}`}>
                                      <button 
                                        onClick={toggleVoiceNote}
                                        className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#00a884] hover:bg-teal-500 flex items-center justify-center text-white shrink-0 shadow focus:outline-none"
                                        aria-label="Play synthesized audio"
                                      >
                                        {voiceNotePlaying ? (
                                          <span className="text-xs font-bold">⏸</span>
                                        ) : (
                                          <span className="text-sm leading-none pl-0.5">▶</span>
                                        )}
                                      </button>
                                      <div className="flex-1 min-w-0">
                                        <div className="text-[9px] sm:text-[10px] font-semibold text-gray-400 uppercase tracking-wider truncate">Voice Note (Synthesized)</div>
                                        <div className="h-1.5 w-full bg-gray-600 rounded-full overflow-hidden mt-1">
                                          <div 
                                            className="h-full bg-emerald-400 transition-all duration-300"
                                            style={{ width: `${voiceNoteProgress * 100}%` }}
                                          />
                                        </div>
                                        <div className="flex items-center justify-between text-[8px] sm:text-[10px] text-gray-500 mt-1">
                                          <span>0:0{Math.floor(voiceNoteProgress * 5)} / 0:05</span>
                                          <span className="truncate">🎙️ Synthesizer</span>
                                        </div>
                                      </div>
                                    </div>
                                  ) : (
                                    <audio src={msg.media.url} controls className="max-w-full" />
                                  )
                                )}

                                {msg.media.type === 'document' && (
                                  <a 
                                    href={msg.media.url} 
                                    download={msg.media.fileName}
                                    className={`p-2.5 sm:p-3 rounded-lg flex items-center space-x-2.5 ${isDarkMode ? 'bg-[#182229] hover:bg-black hover:bg-opacity-20' : 'bg-gray-100 hover:bg-gray-200'}`}
                                  >
                                    <span className="text-xl sm:text-2xl">📄</span>
                                    <div className="text-left overflow-hidden">
                                      <p className="text-[11px] sm:text-xs font-semibold truncate">{msg.media.fileName}</p>
                                      <p className="text-[9px] sm:text-[10px] text-gray-500 uppercase">Download</p>
                                    </div>
                                  </a>
                                )}

                                {msg.media.isOmitted && (
                                  <div className="p-2 bg-black bg-opacity-20 text-[10px] sm:text-[11px] italic flex items-center space-x-1.5 text-gray-400">
                                    <span>📭</span>
                                    <span>{msg.media.fileName}</span>
                                  </div>
                                )}
                              </div>
                            )}

                            {/* Text message content with highlighted search keywords */}
                            <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words pr-8">
                              {renderMessageText(msg.message, msg.id)}
                            </p>

                            {/* Timestamp indicator */}
                            <div className="absolute right-2.5 bottom-1 flex items-center space-x-1 text-[8px] sm:text-[9px] text-gray-400">
                              <span>{msg.timeStr}</span>
                              {isCurrentUser && (
                                <span className="text-sky-400 font-bold">✓✓</span>
                              )}
                            </div>

                          </div>
                        </div>
                      </div>
                    );
                  })
                )}

                <div ref={chatEndRef} />
              </div>
            )}

            {/* TAB B: Dashboard Analytics Screen */}
            {activeTab === 'analytics' && (
              <div className="w-full h-full overflow-y-auto px-3 sm:px-6 py-6 space-y-6 sm:space-y-8">
                
                {/* Responsive Summary Statistics Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  <div className={`p-3 sm:p-4 rounded-xl border shadow-sm transition-colors ${isDarkMode ? 'bg-[#111b21] border-[#222e35]' : 'bg-white border-gray-200'}`}>
                    <p className="text-[10px] sm:text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Total Messages</p>
                    <div className="flex items-baseline space-x-1">
                      <span className="text-xl sm:text-3xl font-extrabold text-[#00a884]">{statistics?.totalCount || 0}</span>
                      <span className="text-[10px] text-gray-400">msgs</span>
                    </div>
                  </div>
                  
                  <div className={`p-3 sm:p-4 rounded-xl border shadow-sm transition-colors ${isDarkMode ? 'bg-[#111b21] border-[#222e35]' : 'bg-white border-gray-200'}`}>
                    <p className="text-[10px] sm:text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Active Days</p>
                    <div className="flex items-baseline space-x-1">
                      <span className="text-xl sm:text-3xl font-extrabold text-[#00a884]">{statistics?.activeDays || 0}</span>
                      <span className="text-[10px] text-gray-400">days</span>
                    </div>
                  </div>

                  <div className={`p-3 sm:p-4 rounded-xl border shadow-sm transition-colors ${isDarkMode ? 'bg-[#111b21] border-[#222e35]' : 'bg-white border-gray-200'}`}>
                    <p className="text-[10px] sm:text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Media Files</p>
                    <div className="flex items-baseline space-x-1">
                      <span className="text-xl sm:text-3xl font-extrabold text-[#00a884]">{statistics?.mediaCount || 0}</span>
                      <span className="text-[10px] text-gray-400">assets</span>
                    </div>
                  </div>

                  <div className={`p-3 sm:p-4 rounded-xl border shadow-sm transition-colors ${isDarkMode ? 'bg-[#111b21] border-[#222e35]' : 'bg-white border-gray-200'}`}>
                    <p className="text-[10px] sm:text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Participants</p>
                    <div className="flex items-baseline space-x-1">
                      <span className="text-xl sm:text-3xl font-extrabold text-[#00a884]">{distinctSendersList.length || 0}</span>
                      <span className="text-[10px] text-gray-400">users</span>
                    </div>
                  </div>
                </div>

                {/* Senders Message share Bar lists */}
                <div className={`p-4 sm:p-6 rounded-2xl border shadow-sm transition-colors ${isDarkMode ? 'bg-[#111b21] border-[#222e35]' : 'bg-white border-gray-200'}`}>
                  <h3 className="text-xs sm:text-sm font-bold text-[#00a884] mb-4 uppercase tracking-wider">Group Engagement Breakdown</h3>
                  <div className="space-y-3 sm:space-y-4">
                    {distinctSendersList.map((sender) => {
                      const count = statistics?.senderCounts[sender] || 0;
                      const percentage = statistics?.totalCount ? ((count / statistics.totalCount) * 100).toFixed(1) : 0;
                      return (
                        <div key={sender} className="space-y-1">
                          <div className="flex items-center justify-between text-[11px] sm:text-xs">
                            <span className="font-semibold truncate max-w-[150px] sm:max-w-none">{sender}</span>
                            <span className="text-gray-400 font-medium shrink-0">{count} msgs ({percentage}%)</span>
                          </div>
                          <div className="h-2 w-full bg-[#182229] bg-opacity-40 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Responsive Hourly Chart and top vocabulary matrices */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                  
                  {/* Hourly Peak Flow Activity (Responsive SVG Representation) */}
                  <div className={`p-4 sm:p-6 rounded-2xl border shadow-sm transition-colors flex flex-col justify-between ${isDarkMode ? 'bg-[#111b21] border-[#222e35]' : 'bg-white border-gray-200'}`}>
                    <div>
                      <h3 className="text-xs sm:text-sm font-bold text-[#00a884] mb-1 uppercase tracking-wider">Active Messaging Hours</h3>
                      <p className="text-[11px] text-gray-400 mb-4 sm:mb-6">Distribution showing peak times of chat interactions.</p>
                    </div>

                    <div className="h-36 sm:h-44 w-full relative flex items-end justify-between border-b border-gray-700 pb-1 sm:pb-2">
                      {statistics?.hourlyCounts.map((val, h) => {
                        const maxCount = Math.max(...statistics.hourlyCounts, 1);
                        const percentHeight = (val / maxCount) * 100;
                        return (
                          <div key={h} className="group relative flex flex-col items-center flex-1 h-full justify-end">
                            <div className="absolute bottom-full mb-1 opacity-0 group-hover:opacity-100 bg-[#00a884] text-white text-[8px] font-bold px-1 py-0.5 rounded shadow z-10 transition-opacity">
                              {val} msgs
                            </div>
                            <div 
                              className="w-[3px] sm:w-[8px] md:w-3 bg-teal-400 group-hover:bg-emerald-400 rounded-t transition-all duration-500"
                              style={{ height: `${Math.max(percentHeight, 4)}%` }}
                            />
                            <span className="text-[8px] sm:text-[9px] text-gray-500 mt-1">
                              {h % 6 === 0 ? `${h}h` : ''}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Top Vocabulary and Keywords */}
                  <div className={`p-4 sm:p-6 rounded-2xl border shadow-sm transition-colors ${isDarkMode ? 'bg-[#111b21] border-[#222e35]' : 'bg-white border-gray-200'}`}>
                    <h3 className="text-xs sm:text-sm font-bold text-[#00a884] mb-1 uppercase tracking-wider">Top Vocabularies</h3>
                    <p className="text-[11px] text-gray-400 mb-4 sm:mb-6">Frequency count of word usages inside conversations.</p>
                    
                    <div className="space-y-2.5 sm:space-y-3">
                      {statistics?.topWords.length === 0 ? (
                        <p className="text-xs text-gray-400">Vocabulary analysis loading.</p>
                      ) : (
                        statistics?.topWords.map(([word, freq], index) => (
                          <div key={word} className="flex items-center justify-between text-[11px] sm:text-xs">
                            <div className="flex items-center space-x-2">
                              <span className="text-[#00a884] font-bold w-4">#{index+1}</span>
                              <span className="font-semibold capitalize truncate max-w-[120px] xs:max-w-none">{word}</span>
                            </div>
                            <span className="text-gray-400 font-medium">{freq} usage</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                </div>

                {/* Emojis statistics grid mapping */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                  
                  <div className={`p-4 sm:p-6 rounded-2xl border shadow-sm transition-colors ${isDarkMode ? 'bg-[#111b21] border-[#222e35]' : 'bg-white border-gray-200'}`}>
                    <h3 className="text-xs sm:text-sm font-bold text-[#00a884] mb-1 uppercase tracking-wider">Emoji Leaderboard</h3>
                    <p className="text-[11px] text-gray-400 mb-4 sm:mb-6">Distribution and frequency mapping of unique expressions.</p>
                    
                    <div className="grid grid-cols-2 xs:grid-cols-3 gap-2.5 sm:gap-3">
                      {statistics?.topEmojis.length === 0 ? (
                        <div className="col-span-2 text-center text-xs text-gray-400 py-6">No emojis computed yet.</div>
                      ) : (
                        statistics?.topEmojis.map(([emoji, freq], index) => (
                          <div key={emoji} className={`flex items-center space-x-2 sm:space-x-3 p-2.5 sm:p-3 rounded-xl ${isDarkMode ? 'bg-[#202c33]' : 'bg-gray-50'}`}>
                            <span className="text-2xl sm:text-3xl leading-none shrink-0">{emoji}</span>
                            <div className="min-w-0">
                              <p className="text-[9px] sm:text-xs font-semibold text-gray-400">Rank #{index+1}</p>
                              <p className="text-xs sm:text-sm font-extrabold truncate">{freq} <span className="text-[9px] sm:text-[10px] text-gray-400 font-normal">uses</span></p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Attachment types stats */}
                  <div className={`p-4 sm:p-6 rounded-2xl border shadow-sm transition-colors flex flex-col justify-between ${isDarkMode ? 'bg-[#111b21] border-[#222e35]' : 'bg-white border-gray-200'}`}>
                    <div>
                      <h3 className="text-xs sm:text-sm font-bold text-[#00a884] mb-1 uppercase tracking-wider">Media Categories</h3>
                      <p className="text-[11px] text-gray-400 mb-4 sm:mb-6">Breakdown composition counts of attachment files.</p>
                    </div>

                    <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5 text-center">
                      <div className={`p-2 sm:p-3 rounded-xl ${isDarkMode ? 'bg-[#202c33]' : 'bg-gray-50'}`}>
                        <span className="text-xl sm:text-2xl block mb-1">🖼️</span>
                        <div className="text-[11px] sm:text-xs font-bold">{statistics?.breakdown.images || 0}</div>
                        <div className="text-[8px] sm:text-[10px] text-gray-400">Images</div>
                      </div>
                      <div className={`p-2 sm:p-3 rounded-xl ${isDarkMode ? 'bg-[#202c33]' : 'bg-gray-50'}`}>
                        <span className="text-xl sm:text-2xl block mb-1">🎙️</span>
                        <div className="text-[11px] sm:text-xs font-bold">{statistics?.breakdown.audios || 0}</div>
                        <div className="text-[8px] sm:text-[10px] text-gray-400">Voice</div>
                      </div>
                      <div className={`p-2 sm:p-3 rounded-xl ${isDarkMode ? 'bg-[#202c33]' : 'bg-gray-50'}`}>
                        <span className="text-xl sm:text-2xl block mb-1">🎥</span>
                        <div className="text-[11px] sm:text-xs font-bold">{statistics?.breakdown.videos || 0}</div>
                        <div className="text-[8px] sm:text-[10px] text-gray-400">Clips</div>
                      </div>
                      <div className={`p-2 sm:p-3 rounded-xl ${isDarkMode ? 'bg-[#202c33]' : 'bg-gray-50'}`}>
                        <span className="text-xl sm:text-2xl block mb-1">📄</span>
                        <div className="text-[11px] sm:text-xs font-bold">{statistics?.breakdown.docs || 0}</div>
                        <div className="text-[8px] sm:text-[10px] text-gray-400">Docs</div>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* TAB C: Responsive Media Grid Gallery */}
            {activeTab === 'media' && (
              <div className="w-full h-full overflow-y-auto px-4 py-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#00a884]">Local Media Gallery</h3>
                    <p className="text-[11px] text-gray-400">Overview list of all unzipped local media attachment files.</p>
                  </div>
                  <span className="text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-500 bg-opacity-25 text-teal-400 self-start sm:self-center shrink-0">
                    {mediaGalleryList.length} attachment assets
                  </span>
                </div>

                {mediaGalleryList.length === 0 ? (
                  <div className="max-w-md mx-auto text-center p-6 border border-gray-800 rounded-2xl bg-[#111b21] mt-8 space-y-3">
                    <span className="text-4xl block">🖼️</span>
                    <h4 className="text-xs sm:text-sm font-semibold text-white">No local attachments mapped</h4>
                    <p className="text-[11px] text-gray-400 leading-relaxed">
                      Upload your exported WhatsApp backup <b>.zip package</b> (instead of the raw .txt file) to automatically extract and view attached multimedia.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                    {mediaGalleryList.map((m) => {
                      if (m.media.type === 'image') {
                        return (
                          <div 
                            key={m.id} 
                            className={`group relative aspect-square rounded-xl overflow-hidden cursor-pointer shadow-sm border transition-transform hover:scale-[1.02] ${isDarkMode ? 'border-gray-800 bg-[#202c33]' : 'border-gray-200 bg-white'}`}
                            onClick={() => setLightboxMedia({
                              url: m.media.url,
                              type: 'image',
                              name: m.media.fileName
                            })}
                          >
                            <img 
                              src={m.media.url} 
                              alt={m.media.fileName}
                              className="w-full h-full object-cover" 
                              loading="lazy"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <p className="text-[9px] text-white truncate font-medium">{m.media.fileName}</p>
                              <p className="text-[8px] text-teal-400 font-bold truncate">{m.sender}</p>
                            </div>
                          </div>
                        );
                      }
                      
                      return (
                        <div 
                          key={m.id}
                          className={`aspect-square rounded-xl p-3 flex flex-col items-center justify-center relative shadow-sm border text-center transition-all hover:scale-[1.02] ${isDarkMode ? 'border-gray-800 bg-[#202c33] hover:bg-[#2c3d4a]' : 'border-gray-200 bg-white hover:bg-gray-50'}`}
                        >
                          <span className="text-2xl block mb-1">
                            {m.media.type === 'audio' ? '🎙️' : '📄'}
                          </span>
                          <p className="text-[10px] font-semibold truncate w-full px-1">{m.media.fileName}</p>
                          <p className="text-[8px] text-gray-400 uppercase tracking-widest mt-0.5">{m.media.type}</p>
                          <span className="text-[9px] text-teal-400 mt-1.5 font-bold truncate w-full px-1">{m.sender}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

          </div>
        </main>
      </div>

      {/* LIGHTBOX POPUP MODULE */}
      {lightboxMedia && (
        <div className="fixed inset-0 bg-black bg-opacity-95 z-50 flex flex-col justify-between p-4 transition-all">
          
          <div className="flex items-center justify-between text-white border-b border-gray-800 pb-2">
            <div className="min-w-0 pr-4">
              <p className="text-xs sm:text-sm font-bold truncate">{lightboxMedia.name}</p>
              <p className="text-[10px] text-gray-400">Offline private media viewer</p>
            </div>
            
            <div className="flex items-center space-x-3 shrink-0">
              {!lightboxMedia.url.startsWith('data:') && (
                <a 
                  href={lightboxMedia.url} 
                  download={lightboxMedia.name}
                  className="px-2.5 py-1.5 bg-[#00a884] hover:bg-teal-500 rounded-lg text-[10px] sm:text-xs font-bold text-white shadow focus:outline-none"
                >
                  Download
                </a>
              )}
              <button 
                onClick={() => setLightboxMedia(null)}
                className="p-1.5 rounded-full hover:bg-gray-800 text-gray-300 hover:text-white font-bold text-base"
                title="Close lightbox"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center py-4">
            <img 
              src={lightboxMedia.url} 
              alt={lightboxMedia.name} 
              className="max-h-[75vh] max-w-full object-contain rounded-lg shadow-xl"
            />
          </div>

          <div className="text-center text-[10px] text-gray-500 py-1">
            Processed 100% locally inside browser sandbox context.
          </div>
        </div>
      )}

      {/* ERROR MODAL CONTAINER */}
      {errorMsg && (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4">
          <div className={`max-w-md w-full rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl text-center border ${isDarkMode ? 'bg-[#111b21] border-[#222e35]' : 'bg-white border-gray-100'}`}>
            <span className="text-3xl sm:text-4xl block">⚠️</span>
            <h3 className="text-sm sm:text-base font-bold">Import Warning</h3>
            <p className="text-xs leading-relaxed opacity-80">{errorMsg}</p>
            <button 
              onClick={() => setErrorMsg("")}
              className="w-full py-2 bg-[#00a884] hover:bg-teal-500 text-white font-semibold rounded-xl text-xs shadow-md transition-colors"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

    </div>
  );
}