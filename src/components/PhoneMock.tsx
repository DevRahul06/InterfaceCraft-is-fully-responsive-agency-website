import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, AudioLines, CalendarDays, Car, Check, MessageCircle, Search, Sparkles, Wrench, Zap } from "lucide-react";

export type PhoneScreenName = "welcome" | "dashboard" | "transfer" | "success";

const softEase = [0.22, 1, 0.36, 1] as const;

function PhoneScreenContent({ screen }: { screen: PhoneScreenName }) {
  return (
    <>
      <div className="screen-status">
        <span>9:41</span>
        <span>••• ▰</span>
      </div>
      {screen === "welcome" && (
        <div className="screen-ui welcome-ui">
          <span className="screen-kicker">SCUFF AUTO SERVICE</span>
          <h2>
            Drive better.
            <br />
            <em>Live bolder.</em>
          </h2>
          <div className="welcome-photo">
            <div className="photo-sun" />
          </div>
          <div className="screen-dots">
            <i className="active" />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      )}
      {screen === "dashboard" && (
        <div className="screen-ui dashboard-ui">
          <span className="screen-kicker">YOUR BOOKING</span>
          <h2>
            Your tech,
            <br />
            <em>on the way.</em>
          </h2>
          <div className="screen-memory">
            <span className="screen-icon">
              <AudioLines size={15} />
            </span>
            <small>PAID · $49.00</small>
            <p>“Curb rash repair, today · ASAP.”</p>
          </div>
          <div className="screen-gentle">
            <Sparkles size={14} />
            <span>We’ll notify you at every step</span>
          </div>
          <div className="screen-action">
            <AudioLines size={20} />
          </div>
          <div className="screen-hint">TAP TO BOOK A TECHNICIAN</div>
        </div>
      )}
      {screen === "transfer" && (
        <div className="screen-ui transfer-ui">
          <span className="screen-kicker">OUR SERVICES</span>
          <h2>
            What does
            <br />
            my car <em>need?</em>
          </h2>
          <div className="screen-search">
            <Search size={13} />
            <span>Curb rash, windshield chip…</span>
          </div>
          <div className="screen-answer">
            <span className="answer-kicker">
              <Sparkles size={11} /> RECOMMENDED
            </span>
            <p>
              <strong>Curb rash repair</strong> comes to your door. Starting from $49.
            </p>
            <div className="answer-footer">
              <span className="tiny-avatar">S</span> From the Scuff workshop <ArrowRight size={11} />
            </div>
          </div>
          <div className="screen-memory-row">
            <span>
              <Wrench size={13} />
            </span>
            <div>
              <strong>Curb rash</strong>
              <small>From $49</small>
            </div>
          </div>
          <div className="screen-memory-row">
            <span>
              <Car size={13} />
            </span>
            <div>
              <strong>Windshield chip</strong>
              <small>From $39</small>
            </div>
          </div>
        </div>
      )}
      {screen === "success" && (
        <div className="screen-ui success-ui">
          <span className="screen-kicker">BOOKING CONFIRMED</span>
          <div className="success-check">
            <Check size={30} />
          </div>
          <h2>
            You’re all
            <br />
            <em>set.</em>
          </h2>
          <p>A technician is on the way. Chat with them in the app.</p>
          <div className="success-link">
            <span className="tiny-avatar">S</span>
            <div>
              <strong>Technician arriving</strong>
              <small>ETA · 12 min</small>
            </div>
            <ArrowRight size={13} />
          </div>
          <div className="screen-dots">
            <i />
            <i />
            <i />
            <i className="active" />
            <i />
          </div>
        </div>
      )}
      <div className="phone-tabbar">
        <span className="selected">
          <Zap size={15} />
        </span>
        <span>
          <MessageCircle size={15} />
        </span>
        <span>
          <Search size={15} />
        </span>
        <span>
          <CalendarDays size={15} />
        </span>
      </div>
    </>
  );
}

/** The phone: bezel, glow and a screen that cross-fades when `screen` changes. Sized by the parent (--phone-width x --phone-height). */
export function PhoneFrame({ screen }: { screen: PhoneScreenName }) {
  return (
    <div className="phone-unit" aria-hidden="true">
      <div className="phone-glow" />
      <div className="phone-shadow" />
      <div className="phone-idle">
        <div className="phone-side side-left" />
        <div className="phone-side side-right" />
        <div className="phone-bezel">
          <div className="phone-screen">
            <div className="dynamic-island">
              <span />
            </div>
            <AnimatePresence initial={false}>
              <motion.div
                key={screen}
                className={`phone-screen-view screen-${screen}`}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: softEase }}
              >
                <PhoneScreenContent screen={screen} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
