import { post } from './fetch';
import { deserializeResponse } from 'utils/apiUtils';

export type ReplicateTest = {
    // 'ok', or why the pseudobulk test across replicates didn't run.
    status: string;
    method?: 'limma-treat';
    min_log2_fold_change?: number;
    replicates?: { name: string; n_selected: number; n_reference: number; used: boolean }[];
    n_genes_tested?: number;
};

export type CellDeResponse = {
    strain: string;
    test: string;
    n_selected: number;
    n_reference: number;
    block?: 'time' | null;
    blocks?: { name: string; n_selected: number; n_reference: number; used: boolean }[];
    genes: string[];
    symbols: string[];
    log2_fold_change: number[];
    cohens_d: number[];
    // Fraction of selected / reference cells in which the gene is detected.
    pct_selected: number[];
    pct_reference: number[];
    pvalue: number[];
    neg_log10_pvalue: number[];
    fdr: number[];
    neg_log10_fdr: number[];
    replicate_test: ReplicateTest;
    // Present when replicate_test.status is 'ok'; null for genes too lowly expressed to test.
    replicate_pvalue?: (number | null)[];
    replicate_fdr?: (number | null)[];
    replicate_log2_fold_change?: (number | null)[];
};

export const isCellDeEnabled = (): boolean =>
    typeof CELL_DE_API_URL !== 'undefined' && CELL_DE_API_URL != null;

/**
 * Differential expression of the selected single cells vs reference cells of the same strain
 * (all other cells when `reference` is omitted), within each time point with `block: 'time'`.
 */
export const compareCells = async ({
    strain,
    cells,
    reference,
    block,
    minLog2FoldChange,
}: {
    strain: string;
    cells: number[];
    reference?: number[];
    block?: 'time';
    /** Replicate TREAT threshold; service default is 1 (twofold), 0 tests against zero. */
    minLog2FoldChange?: number;
}): Promise<CellDeResponse> => {
    const endpoint = CELL_DE_API_URL;
    if (endpoint == null) {
        throw new Error('Single-cell differential expression endpoint is not configured.');
    }

    // Resolve the (possibly relative, proxied) endpoint to absolute; post() needs it.
    const url = new URL(endpoint, window.location.origin).toString();

    return deserializeResponse<CellDeResponse>(
        await post(url, {
            strain,
            cells,
            ...(reference != null && { reference }),
            ...(block != null && { block }),
            ...(minLog2FoldChange != null && { min_log2_fold_change: minLog2FoldChange }),
        }),
    );
};
