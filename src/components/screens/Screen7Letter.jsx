import React, { useRef, useState } from 'react'
import videoSrc from '../../assets/Video/video.mp4'

export default function Screen7Letter() {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  const togglePlay = () => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {})
      setPlaying(true)
    } else {
      videoRef.current.pause()
      setPlaying(false)
    }
  }

  return (
    <div id="screen7" className="screen letter-screen">
      <div className="letter-scroll-area" id="letterScrollArea">

        {/* ── Heading ── */}
        <div className="letter-heading-block" id="letterHeading">
          <p className="letter-heading-line1">
            You got every answer right…
          </p>
          <p className="letter-heading-line2">
            because this story has always been yours ❤️
          </p>
          <p className="letter-heading-sub">
            Now here's a little reminder of how much you mean to us.
          </p>
        </div>

        {/* ── Video ── */}
        <div className="letter-video-wrap" id="letterVideoWrap">
          <video
            ref={videoRef}
            id="letterVideo"
            className="letter-video"
            src={videoSrc}
            playsInline
            onEnded={() => setPlaying(false)}
          />
          <button
            id="letterVideoPlayBtn"
            className={`letter-video-play-btn ${playing ? 'playing' : ''}`}
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pause video' : 'Play video'}
          >
            {playing ? '⏸' : '▶'}
          </button>
        </div>

        {/* ── Marathi Letter ── */}
        <div className="letter-text-card" id="marathiLetter">
          <p className="letter-salutation">आई,</p>
          <div className="letter-body">
            <p>
              लहानपणी काही गोष्टी इतक्या सवयीच्या असतात,<br />
              की त्यांची किंमत कधी जाणवतच नाही.
            </p>
            <p>
              सकाळी उठल्यावर तयार असलेला डबा,<br />
              आजारपणात कपाळावर ठेवलेला हात,<br />
              स्वतःचा थकवा बाजूला ठेवून<br />
              "तुम्ही आधी जेवा" म्हणणारी तू…
            </p>
            <p>हे सगळं त्या वेळी अगदी नेहमीचं वाटायचं.</p>
            <p>
              पण मोठं होत गेलो<br />
              तसं कळायला लागलं —<br />
              घर चालवणं म्हणजे फक्त काम करणं नसतं,<br />
              तर रोज स्वतःला थोडं थोडं विसरून<br />
              दुसऱ्यांसाठी जगणं असतं.
            </p>
            <p>आणि ते तू आयुष्यभर केलंस.</p>
            <p>
              आज मागे वळून बघताना जाणवतं,<br />
              आपल्या आयुष्यातल्या सगळ्यात शांत त्यागांमध्ये<br />
              तुझं नाव पहिलं येतं.
            </p>
            <p>
              आम्हाला उभं करताना<br />
              तू आणि बाबांनी स्वतःचं आयुष्य किती सहजपणे आमच्यात मिसळून टाकलं,<br />
              हे आता समजायला लागलंय.
            </p>
            <p>
              आम्ही जे काही आहोत,<br />
              जितकं चांगलं आहोत,<br />
              त्याच्या मुळाशी तुम्ही दोघं आहात.
            </p>
            <p>
              आणि कदाचित हे आपण रोज बोलत नाही,<br />
              पण तुमच्याबद्दलचा अभिमान<br />
              मनात कायम शांतपणे उभा असतो.
            </p>
            <p>
              आता फक्त एकच इच्छा आहे —<br />
              तुम्ही दोघं कायम निरोगी राहा,<br />
              हसत राहा,<br />
              आणि असेच आमच्या आयुष्यात राहा.
            </p>
          </div>
        </div>

        {/* bottom breathing room */}
        <div style={{ height: '48px', flexShrink: 0 }} />
      </div>
    </div>
  )
}
