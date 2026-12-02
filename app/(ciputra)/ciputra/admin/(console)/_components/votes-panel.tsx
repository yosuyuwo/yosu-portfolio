"use client"

import { useQuery } from "@tanstack/react-query"

import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useTRPC } from "@/lib/trpc/client"

import { Mascot } from "../../../_components/mascot"
import { LIVE_QUERY_OPTIONS } from "../../../_lib/live-query"
import { Panel } from "./panel"

type Ratings = { idea: number; positioning: number; pitch: number }

function average(rows: readonly Ratings[], key: keyof Ratings): string {
  if (rows.length === 0) return "–"
  const total = rows.reduce((sum, row) => sum + row[key], 0)
  return (total / rows.length).toFixed(1)
}

export function VotesPanel() {
  const trpc = useTRPC()
  const votes = useQuery({
    ...trpc.ciputra.presenter.votes.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })

  if (!votes.data) return <Skeleton className="h-64 rounded-2xl" />

  return (
    <Panel title="Votes">
      <p className="-mt-2 text-sm text-muted-foreground">
        Only you see this. Ratings are 1 to 5, from you and the lecturer.
      </p>
      {votes.data.map(({ team, judges }) => (
        <section key={team.id} className="flex flex-col gap-2">
          <h3 className="flex items-center gap-2 font-medium">
            <Mascot mascot={team.mascot} className="size-7" />
            {team.name}
            <span className="text-sm font-normal text-muted-foreground">
              {judges.length} judges
            </span>
          </h3>
          {judges.length === 0 ? (
            <p className="text-sm text-muted-foreground">No scores yet.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Judge</TableHead>
                  <TableHead className="text-right">Idea</TableHead>
                  <TableHead className="text-right">Positioning</TableHead>
                  <TableHead className="text-right">Pitch</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="tabular-nums">
                {judges.map((judge) => (
                  <TableRow key={judge.id}>
                    <TableCell className="font-medium">{judge.name}</TableCell>
                    <TableCell className="text-right">{judge.idea}</TableCell>
                    <TableCell className="text-right">
                      {judge.positioning}
                    </TableCell>
                    <TableCell className="text-right">{judge.pitch}</TableCell>
                  </TableRow>
                ))}
                {judges.length > 1 && (
                  <TableRow className="text-muted-foreground">
                    <TableCell>Average</TableCell>
                    <TableCell className="text-right">
                      {average(judges, "idea")}
                    </TableCell>
                    <TableCell className="text-right">
                      {average(judges, "positioning")}
                    </TableCell>
                    <TableCell className="text-right">
                      {average(judges, "pitch")}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </section>
      ))}
    </Panel>
  )
}
