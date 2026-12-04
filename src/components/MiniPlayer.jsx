import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  ListMusic,
  Repeat,
  Repeat1,
  Volume2,
  VolumeX,
  Heart,
} from 'lucide-react'
import Artwork from './Artwork'

function formatTime(value) {
  const seconds = Math.max(0, Math.floor(Number(value) || 0))
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

function MiniPlayer({
  song,
  isPlaying,
  isLoading = false,
  error = '',
  currentTime = 0,
  duration = 0,
  repeatMode = 'off',
  volume = 70,
  onVolumeChange,
  onTogglePlay,
  onSeek,
  onPreviousTrack,
  onNextTrack,
  onOpenQueue,
  onToggleRepeat,
  isFavorite = false,
  onToggleFavorite,
}) {
  if (!song) return null

  const progress =
    Number.isFinite(duration) && duration > 0
      ? Math.min(
          Math.max((currentTime / duration) * 100, 0),
          100,
        )
      : 0

  const repeatLabel =
    repeatMode === 'one'
      ? 'Repeat one'
      : repeatMode === 'queue'
        ? 'Repeat queue'
        : 'Repeat off'

  return (
    <div className="fixed inset-x-0 bottom-[76px] z-30 px-3 pb-2 lg:bottom-4 lg:left-[280px] lg:right-4 lg:px-0">
      <div className="mini-player-shell mx-auto max-w-6xl rounded-[22px] border border-white/10 bg-[#111820]/95 px-3 py-2 shadow-[0_18px_55px_rgba(0,0,0,0.48)] backdrop-blur-2xl">
        <div className="mini-player-main grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-1 py-1 lg:grid-cols-[minmax(180px,1fr)_minmax(280px,1.15fr)_minmax(150px,1fr)]">
          {/* Track information */}
          <div className="mini-player-track flex min-w-0 items-center gap-3 text-left">
            <div
              className={`relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${
                song.cover || 'from-white/10 to-white/5'
              }`}
            >
              <Artwork
                src={song.artwork}
                className="absolute inset-0 h-full w-full object-cover"
                iconSize={16}
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {song.title}
              </p>

              <p className="truncate text-xs text-white/55">
                {song.artist}
              </p>
            </div>

          </div>

          {/* Player controls */}
          <div className="mini-player-transport flex shrink-0 items-center justify-center gap-1.5 sm:gap-2 lg:col-start-2 lg:row-start-1">
            {/* Previous */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onPreviousTrack()
              }}
              disabled={isLoading}
              className="flex h-10 w-10 touch-manipulation items-center justify-center rounded-full bg-white/8 text-white transition active:scale-95 disabled:cursor-wait disabled:opacity-50"
              aria-label="Previous track"
            >
              <SkipBack size={14} />
            </button>

            {/* Play / Pause */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onTogglePlay()
              }}
              disabled={isLoading}
              className="flex h-11 w-11 touch-manipulation items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-orange-400 text-white shadow-glow transition active:scale-95 disabled:cursor-wait disabled:opacity-60"
              aria-label={
                isPlaying
                  ? 'Pause playback'
                  : 'Play playback'
              }
            >
              {isLoading ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              ) : isPlaying ? (
                <Pause
                  size={16}
                  fill="currentColor"
                />
              ) : (
                <Play
                  size={16}
                  fill="currentColor"
                  className="ml-0.5"
                />
              )}
            </button>

            {/* Next */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onNextTrack()
              }}
              disabled={isLoading}
              className="flex h-10 w-10 touch-manipulation items-center justify-center rounded-full bg-white/8 text-white transition active:scale-95 disabled:cursor-wait disabled:opacity-50"
              aria-label="Next track"
            >
              <SkipForward size={14} />
            </button>

          </div>

          <div className="mini-player-utility flex shrink-0 items-center justify-end gap-1 lg:col-start-3 lg:row-start-1">
            {/* Like is grouped with secondary actions, not crowded against the title */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onToggleFavorite?.(song)
              }}
              aria-label={isFavorite ? 'Remove from liked songs' : 'Add to liked songs'}
              aria-pressed={isFavorite}
              title={isFavorite ? 'Remove from liked songs' : 'Add to liked songs'}
              className={`mini-player-like flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition active:scale-95 ${isFavorite ? 'is-liked' : ''}`}
            >
              <Heart size={17} fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
            <span className="mini-player-action-divider" aria-hidden="true" />
            {/* Volume: native audio and YouTube share the same 0–100 control */}
            <div className="mini-player-volume flex items-center gap-2" title="Volume">
              {volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={volume}
                style={{ '--volume-progress': `${volume}%` }}
                onChange={(event) => onVolumeChange?.(event.target.value)}
                aria-label="Volume"
                className="mini-player-volume-input"
              />
            </div>

            {/* Repeat */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onToggleRepeat?.()
              }}
              disabled={isLoading}
              className={`mini-player-repeat flex h-10 w-10 touch-manipulation items-center justify-center rounded-full bg-white/8 transition active:scale-95 disabled:cursor-wait disabled:opacity-50 ${
                repeatMode !== 'off'
                  ? 'text-pink-400'
                  : 'text-white'
              }`}
              aria-label={repeatLabel}
              title={repeatLabel}
            >
              {repeatMode === 'one' ? (
                <Repeat1 size={15} />
              ) : (
                <Repeat size={15} />
              )}
            </button>

            {/* Queue */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onOpenQueue()
              }}
              className="mini-player-queue-button flex h-10 w-10 touch-manipulation items-center justify-center rounded-full bg-white/8 text-white transition active:scale-95"
              aria-label="Open queue"
            >
              <ListMusic size={14} />
            </button>
          </div>
        {/* Spotify-style seek bar: drag the thumb or click anywhere on the track */}
        <div className="mini-player-seek mt-1.5 flex items-center gap-2 px-2 lg:mx-auto lg:w-[min(38%,440px)] lg:-translate-y-1">
          <span className="w-8 shrink-0 text-right text-[10px] tabular-nums text-white/45">
            {formatTime(currentTime)}
          </span>
          <div className="mini-player-seek-track">
            <div
              className="mini-player-seek-fill"
              style={{ width: `${progress}%` }}
              aria-hidden="true"
            />
            <input
              type="range"
              min="0"
              max={Number.isFinite(duration) && duration > 0 ? duration : 0}
              step="0.1"
              value={Number.isFinite(currentTime) ? currentTime : 0}
              onChange={(event) => onSeek?.(event.target.value)}
              disabled={!Number.isFinite(duration) || duration <= 0}
              aria-label="Seek through current song"
              className="mini-player-seek-input"
            />
          </div>
          <span className="w-8 shrink-0 text-[10px] tabular-nums text-white/45">
            {formatTime(duration)}
          </span>
        </div>
        </div>

        {error ? (
          <p className="px-2 pt-1 text-[11px] text-white/55">
            {error}
          </p>
        ) : null}
      </div>
    </div>
  )
}

export default MiniPlayer