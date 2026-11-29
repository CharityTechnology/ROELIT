"use client";

import * as React from "react";
import type {
  Applicant,
  ApplicantStatus,
  DocumentDecision,
  RejectValues,
  RequestInfoValues,
} from "../types";

export function useApplicants(initial: Applicant[], actor = "Biobele Owen") {
  const [applicants, setApplicants] = React.useState(initial);

  function update(id: string, fn: (a: Applicant) => Applicant) {
    setApplicants((list) => list.map((a) => (a.id === id ? fn(a) : a)));
  }

  function logged(a: Applicant, text: string): Applicant {
    return {
      ...a,
      activity: [{ id: `act-${Date.now()}`, actor, text, time: "Just now" }, ...a.activity],
    };
  }

  function setStatus(id: string, status: ApplicantStatus, text: string) {
    update(id, (a) => logged({ ...a, status }, text));
  }

  function decideDocument(
    applicantId: string,
    documentId: string,
    decision: DocumentDecision,
    note?: string,
  ) {
    update(applicantId, (a) => {
      const doc = a.documents.find((d) => d.id === documentId);
      if (!doc) return a;
      const verb = decision === "Verified" ? "verified" : "rejected";
      const text = `${verb} ${doc.name}${note ? ` · ${note}` : ""}`;
      return logged(
        {
          ...a,
          status: a.status === "Pending" ? "In review" : a.status,
          documents: a.documents.map((d) => (d.id === documentId ? { ...d, status: decision } : d)),
        },
        text,
      );
    });
  }

  function reject(id: string, { reason }: RejectValues) {
    setStatus(id, "Rejected", `rejected the application · ${reason}`);
  }

  function requestInfo(id: string, { documentIds }: RequestInfoValues) {
    update(id, (a) => {
      const names = a.documents.filter((d) => documentIds.includes(d.id)).map((d) => d.name);
      return logged(
        {
          ...a,
          status: "Info requested",
          documents: a.documents.map((d) =>
            documentIds.includes(d.id) ? { ...d, status: "Pending" } : d,
          ),
        },
        `requested again: ${names.join(", ")}`,
      );
    });
  }

  return {
    applicants,
    decideDocument,
    approve: (id: string) => setStatus(id, "Verified", "approved the driver"),
    reject,
    requestInfo,
  };
}
