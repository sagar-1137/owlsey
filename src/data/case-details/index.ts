import type { CaseDetail } from "./types";
import { DETAILS as A } from "./group-a";
import { DETAILS as B } from "./group-b";
import { DETAILS as C } from "./group-c";

export type { CaseDetail };

/* Written in three groups (in parallel); one lookup for the template. */
const CASE_DETAILS: Record<string, CaseDetail> = { ...A, ...B, ...C };

export const getCaseDetail = (slug: string): CaseDetail | undefined => CASE_DETAILS[slug];
