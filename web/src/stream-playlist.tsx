import { useState } from "react";
import { closestCenter, DndContext, KeyboardSensor, pointerWithin, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import type { CollisionDetection } from "@dnd-kit/core";
import { SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { IconGripVertical, IconPlayerPlayFilled, IconPlus, IconTrash } from "@tabler/icons-react";
import { GlassButton } from "./components/liquid-glass/glass-button";
import { Button } from "./components/ui/button";
import { FileName } from "./file-name";
import { formatDuration } from "./format";
import { messages } from "./i18n";
import { player } from "./player";
import type { Track } from "./player";

type PlayerState = ReturnType<typeof player.snapshot>;
const detectTrack: CollisionDetection = args => args.pointerCoordinates ? pointerWithin(args) : closestCenter(args);

function TrackRow({
  track,
  state,
  canPlay,
  selected,
  onSelect,
}: {
  track: Track;
  state: PlayerState;
  canPlay: boolean;
  selected: boolean;
  onSelect: (selected: boolean) => void;
}) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } =
    useSortable({ id: track.id, disabled: state.controlling });

  return (
    <tr
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      data-dragging={isDragging || undefined}
      aria-current={state.currentId === track.id || undefined}
    >
      <td className="cell-check">
        <input
          type="checkbox"
          className="audio-checkbox"
          checked={selected}
          disabled={state.controlling}
          aria-label={messages.selectTrack(track.file.name)}
          onChange={event => onSelect(event.currentTarget.checked)}
        />
      </td>
      <td>
        <div className="flex min-w-0 items-center gap-2">
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            className="drag-handle shrink-0"
            disabled={state.controlling}
            ref={setActivatorNodeRef}
            {...attributes}
            {...listeners}
            aria-label={messages.reorderTrack(track.file.name)}
          >
            <IconGripVertical aria-hidden="true" />
          </Button>
          <FileName className="flex-1 font-medium" name={track.file.name} />
        </div>
      </td>
      <td className="cell-duration">
        {track.duration === undefined ? "—" : formatDuration(track.duration)}
      </td>
      <td className="cell-actions w-24">
        <div className="inline-flex items-center justify-end gap-1">
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            disabled={state.controlling || !canPlay}
            aria-label={messages.playTrack(track.file.name)}
            title={messages.playTrack(track.file.name)}
            onClick={() => void player.playTrack(track.id)}
          >
            <IconPlayerPlayFilled aria-hidden="true" />
          </Button>
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            className="hover:text-destructive"
            disabled={state.controlling}
            aria-label={messages.removeTrack(track.file.name)}
            title={messages.removeAudio}
            onClick={() => void player.removeTracks(track.id)}
          >
            <IconTrash aria-hidden="true" />
          </Button>
        </div>
      </td>
    </tr>
  );
}

export function StreamPlaylist({
  state,
  canPlay,
  onAdd,
}: {
  state: PlayerState;
  canPlay: boolean;
  onAdd: () => void;
}) {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const selectedIds = state.tracks.filter(track => selected.has(track.id)).map(track => track.id);
  const allSelected = selectedIds.length > 0 && selectedIds.length === state.tracks.length;
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const trackName = (id: string | number) => state.tracks.find(track => track.id === id)?.file.name ?? String(id);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={detectTrack}
      accessibility={{
        screenReaderInstructions: { draggable: messages.drag.instructions },
        announcements: {
          onDragStart: ({ active }) => messages.drag.start(trackName(active.id)),
          onDragOver: ({ active, over }) => over && over.id !== active.id
            ? messages.drag.over(trackName(active.id), trackName(over.id)) : undefined,
          onDragEnd: ({ active, over }) => over ? messages.drag.end(trackName(active.id)) : messages.drag.cancel(trackName(active.id)),
          onDragCancel: ({ active }) => messages.drag.cancel(trackName(active.id)),
        },
      }}
      onDragEnd={({ active, over }) => { if (over) player.reorder(String(active.id), String(over.id)); }}
    >
      <SortableContext items={state.tracks.map(track => track.id)} strategy={verticalListSortingStrategy}>
        <div className="flex flex-col">
          {/* Open Unified Audio Table Toolbar: Add Audio button placed directly LEFT of Selected Count */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
            <div className="flex flex-wrap items-center gap-3">
              <GlassButton
                size="sm"
                icon={<IconPlus aria-hidden="true" />}
                iconPosition="start"
                disabled={state.controlling}
                onClick={onAdd}
              >
                {messages.addAudio}
              </GlassButton>
              <span className="text-xs font-medium tabular-nums text-muted-foreground">
                {messages.deviceDownload.selectedFiles(selectedIds.length)}
              </span>
              {selectedIds.length > 0 && (
                <GlassButton
                  size="sm"
                  className="text-destructive"
                  icon={<IconTrash aria-hidden="true" />}
                  iconPosition="start"
                  disabled={state.controlling}
                  onClick={async () => { await player.removeTracks(selectedIds); setSelected(new Set()); }}
                >
                  {messages.removeSelected}
                </GlassButton>
              )}
            </div>
          </div>

          <div className="overflow-x-auto lg:overflow-visible">
            <table className="audio-table table-fixed min-w-[420px] lg:min-w-0" aria-label={messages.playlist}>
              <colgroup>
                <col className="w-11" />
                <col />
                <col className="w-24" />
                <col className="w-24" />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col" className="cell-check">
                    <input
                      type="checkbox"
                      className="audio-checkbox"
                      checked={allSelected}
                      disabled={state.controlling}
                      aria-label={messages.selectAllTracks}
                      ref={node => { if (node) node.indeterminate = selectedIds.length > 0 && !allSelected; }}
                      onChange={event => setSelected(event.currentTarget.checked ? new Set(state.tracks.map(track => track.id)) : new Set())}
                    />
                  </th>
                  <th scope="col">{messages.deviceDownload.fileName}</th>
                  <th scope="col">{messages.deviceDownload.duration}</th>
                  <th scope="col"><span className="sr-only">{messages.removeAudio}</span></th>
                </tr>
              </thead>
              <tbody>
                {state.tracks.map(track => (
                  <TrackRow
                    key={track.id}
                    track={track}
                    state={state}
                    canPlay={canPlay}
                    selected={selected.has(track.id)}
                    onSelect={checked => setSelected(current => {
                      const next = new Set(current);
                      if (checked) next.add(track.id);
                      else next.delete(track.id);
                      return next;
                    })}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SortableContext>
    </DndContext>
  );
}
