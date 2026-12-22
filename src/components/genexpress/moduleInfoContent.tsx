import { ReactNode } from 'react';

export const timeSeriesInfo: ReactNode = (
    <div>
        <p>
            Select a time-series dataset and build your gene list. Most other modules are disabled
            until a time series is selected.
        </p>
        <p>
            <b>Filter</b> and sort experiments by Project, Details, Strain, Treatment, Growth, or
            Citation. Scroll right to view additional columns in the table. Search genes with{' '}
            <b>autocomplete</b> by name or DDB ID, or <b>paste</b> / <b>drag-and-drop</b> a list to
            bulk-import. <b>Save</b> gene sets to local storage and reload them via <b>History</b>.
        </p>
        <p>
            <b>How to use</b>
        </p>
        <ul>
            <li>Click a row in the table to select a time series.</li>
            <li>Type in the gene search box or paste/drop a gene list.</li>
            <li>Click a gene chip to view details or highlight it.</li>
            <li>Use Copy, Clear all, Save, and History to manage your list.</li>
        </ul>
    </div>
);

export const expressionTimeCoursesInfo: ReactNode = (
    <div>
        <p>
            Visualize gene expression (<b>RPKM</b>) over developmental time for your selected genes.
            Each line represents one gene across time points.
        </p>
        <p>
            Use <b>Find Similar Genes</b> to discover genes with correlated expression (Euclidean,
            Pearson, or Spearman), and <b>Compare To</b> to overlay curves from other datasets.
            Toggle <b>Color by time series</b> and <b>Legend</b> for multi-dataset views.
        </p>
        <p>
            <b>How to use</b>
        </p>
        <ul>
            <li>Hover over a data point to reveal detailed information.</li>
            <li>Click a line to highlight that gene across all modules.</li>
            <li>
                Click Find Similar Genes, pick a query gene and distance, then Select to add
                results.
            </li>
            <li>Click Compare To to overlay additional time series.</li>
        </ul>
        <p>
            <b>Tip:</b> If no plot appears, ensure a time series and at least one gene are selected
            in Time Series and Gene Selection module.
        </p>
    </div>
);

export const differentialExpressionsInfo: ReactNode = (
    <div>
        <p>
            Explore differential gene expression with an interactive volcano plot. The <b>x-axis</b>{' '}
            shows log2(Fold Change). For bulk comparisons, the <b>y-axis</b> shows −log₁₀ of the
            labelled source value. For the prespore versus prestalk comparison, empirical-Bayes P
            comes from <code>ebays.pval</code>. Its multiple-testing adjustment is undocumented.
            Genes on the right have higher expression in prespore cells, and genes on the left have
            higher expression in prestalk cells.
        </p>
        <p>
            <b>Markers of selected cells</b>
        </p>
        <p>
            Cells selected in the Single-Cell Expression module are compared with unselected cells
            from the <b>Same time points</b> or with <b>All other cells</b>, and appear here as a{' '}
            <b>Markers</b> entry. With Same time points, selected cells are compared only with cells
            collected at their own time point, and the time points are then combined (weighted by
            the number of cells), so a gene that just changes with developmental time does not rank
            high. Bookmarks made before this option compared with the unselected cells of those time
            points pooled together, and still do. Genes are ranked by effect size: the <b>y-axis</b>{' '}
            shows |Cohen&apos;s d|, which doesn&apos;t grow with the number of cells. A large effect
            size can also come from a gene expressed broadly around the selected cells, so genes
            past both thresholds are coloured only if they are rarely detected in the group where
            they are lower: in at most <b>Max % detected</b> of the reference cells for genes higher
            in the selection, or of the selected cells for genes lower in it (10% by default, 100
            turns this off), similar to scanpy&apos;s marker filter. Detection rates are in the gene
            table. With <b>Only selection-specific genes</b> ticked, brushing the plot picks only
            the coloured genes. Non-detection can be dropout, so treat genes lower in a small
            selection with care.
        </p>
        <p>
            <b>Several regions</b>
        </p>
        <p>
            When the selected cells form separate regions on the UMAP, choose{' '}
            <b>Combined selection</b> to treat them as one population (larger regions weigh more),
            or <b>All selected regions</b> to find markers they share. Each region is then compared
            with the unselected cells (from its own time points, for <b>Same time points</b>), and a
            gene counts only if it changes in the same direction in every region. The plot shows
            each gene&apos;s weakest fold change and effect size over the regions, and the gene
            table its largest replicate p-value.
        </p>
        <p>
            P-values are only in the gene table. They come from a pseudobulk test across the
            strain&apos;s biological replicates (separately grown fluorescent lines, or separate
            libraries), not from treating each cell as a replicate. By default, the test asks
            whether the pseudobulk expression change exceeds twofold in either direction (TREAT).
            This is separate from the plot&apos;s Fold Change filter. P-values remain exploratory,
            because the cells were selected from the same data. They are missing when fewer than two
            replicates have at least 10 selected and 10 reference cells.
        </p>
        <p>
            Adjust the fold-change and vertical-axis thresholds to filter genes. Toggle{' '}
            <b>Outliers</b> to expand the x-axis range. <b>Brush-select</b> points to add genes to
            your list.
        </p>
        <p>
            <b>How to use</b>
        </p>
        <ul>
            <li>Choose a dataset from the dropdown.</li>
            <li>
                Click and drag on the plot to select genes; a table opens where you can append or
                replace your gene list.
            </li>
            <li>Hover over points to see gene name and exact values.</li>
        </ul>
        <p>
            <b>Tip:</b> Selection is disabled if the organism in the time series doesn't match the
            differential expression dataset.
        </p>
    </div>
);

export const goEnrichmentInfo: ReactNode = (
    <div>
        <p>
            Explore the Gene Ontology (GO) annotations shared by your genes. The panel uses your{' '}
            <b>highlighted genes</b> when you have highlighted any, and otherwise uses all your{' '}
            <b>selected genes</b>. Choose an <b>Aspect</b> to browse biological processes, molecular
            functions, or cellular components.
        </p>
        <p>
            <b>Score</b> compares the frequency of a term in your annotated genes with its frequency
            among all genes in the annotation background. A score of 2 means the term is twice as
            frequent in your list.
        </p>
        <p>
            The <b>p-value</b> column gives the probability of seeing <b>at least</b> the observed
            number of matches when drawing the same number of annotated genes at random from the
            background (one-sided hypergeometric test). The filter keeps p-values at or below the
            chosen threshold. The <b>FDR</b> column adjusts the p-values for testing many terms
            (Benjamini-Hochberg, over all terms that contain at least one of your genes). Terms
            share genes, so treat FDR values as a guide rather than independent tests.
        </p>
        <p>
            <b>How to use</b>
        </p>
        <ul>
            <li>Click a term row to collapse/expand children in tree view.</li>
            <li>Toggle the Hierarchy switch to change between tree and flat views.</li>
            <li>
                Click the number in the N column to see associated genes and add them to your list.
            </li>
            <li>The associations modal links to AmiGO for details.</li>
        </ul>
        <p>
            <b>Tip:</b> If no terms are found, try selecting more genes, changing the aspect, or
            relaxing the p-value threshold.
        </p>
    </div>
);

export const clusteringInfo: ReactNode = (
    <div>
        <p>
            Cluster genes by expression similarity and visualize as a dendrogram with heatmap.
            Requires <b>at least two genes</b>.
        </p>
        <p>
            Choose a <b>Distance Measure</b> (Euclidean, Pearson, or Spearman) and{' '}
            <b>Clustering Linkage</b> (Single, Average, or Complete). The <b>heatmap</b> shows
            expression values across time points alongside the dendrogram.
        </p>
        <p>
            <b>How to use</b>
        </p>
        <ul>
            <li>Click a branch to highlight genes in that cluster.</li>
            <li>Ctrl/Cmd + click to multi-select; click empty space to clear.</li>
            <li>Hover over heatmap cells to see time point and value.</li>
        </ul>
        <p>
            <b>Tip:</b> Highlighted genes propagate to other modules (e.g., GO Enrichment uses
            highlighted genes).
        </p>
    </div>
);

export const singleCellInfo: ReactNode = (
    <div>
        <p>Explore single-cell RNA-seq data on a UMAP projection.</p>
        <p>
            <b>About the data</b>
        </p>
        <p>
            Data are provided for AX4 (the laboratory wild type) and two mutant strains: <i>acaA</i>
            − and <i>acaA</i>− <i>pkaC</i>OE. Cells were grown axenically, developed on black
            nitrocellulose filters, and collected after 0, 4, 8, 12, 16, and 20 hours of
            development. Samples were processed for scRNA-seq using Chromium Single Cell Gene
            Expression kits (10x Genomics) and embedded using the four-layer Universal Cell
            Embedding (UCE) model{' '}
            <a href="https://doi.org/10.1101/2023.11.28.568918" target="_blank" rel="noreferrer">
                (Rosen et al., 2024)
            </a>
            . The resulting cell embeddings were visualized in two dimensions using UMAP and
            clustered with Leiden. Mutant strains are mapped to the AX4 reference embedding space.
        </p>
        <p>
            <b>How to use</b>
        </p>
        <ul>
            <li>Select a strain from the Strain dropdown.</li>
            <li>Choose Color by: Expression (gene intensity), Time (0–20 hr), or Cell type.</li>
            <li>When a gene is selected, cells expressing it appear at higher color intensity.</li>
            <li>Toggle Legend for color interpretation.</li>
            <li>
                Zoom in and zoom out using the scroll wheel. Double-click on the plot to reset the
                view.
            </li>
            <li>
                To select cells, draw around them with the lasso tool, chosen at the top left of the
                plot by default; hold Shift to add to the selection, and press Esc to clear it. With
                the lasso tool you can also click a single cell to select it, or Shift + click to
                add or remove it. Choose the pan tool to drag the plot; with it, Shift + drag draws
                the same outline. You can also click a Time or Cell type legend entry to select that
                group (Shift + click adds or removes it). Then find the cells&apos; markers against
                the same time points or all other cells. The result opens in Differential
                expression.
            </li>
        </ul>
        <p>
            <b>Source:</b>{' '}
            <a href="https://doi.org/10.1038/s42003-026-09806-5" target="_blank" rel="noreferrer">
                Katoh-Kurasawa et al., Communications Biology, 2026
            </a>
            ; GEO accession{' '}
            <a
                href="https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE305468"
                target="_blank"
                rel="noreferrer"
            >
                GSE305468
            </a>
            .
        </p>
    </div>
);
