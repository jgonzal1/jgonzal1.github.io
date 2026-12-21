window.PLOTLYENV=window.PLOTLYENV || {};
if (document.getElementById("twrrAllInvs")) {
    Plotly.newPlot(
        "twrrAllInvs",
        twror_all_scatters,
        {
            "autosize": false,
            "height": 288,
            "hovermode": "closest",
            "width": 600,
            "margin": {
                "t": 30, "r": 15, "b": 0, "l": 0, "pad": 0
            },
            "template": plotly_template,
            "xaxis": {
                "anchor": "y",
                "domain": [0.0, 1.0],
                "mirror": "ticks",
                "nticks": 8,
                "range": ["2025-07-06 15:36:00", "2026-12-24 08:24:00"],
                "showgrid": true,
                "showline": true,
                "side": "bottom",
                "tickfont": { "size": 10.0 },
                "tickangle": 45,
                "ticks": "inside",
                "type": "date",
                "zeroline": false,
                "title": { "text": "Date", "font": { "color": "#000000", "size": 15.0 } },
                "tickmode": "array",
                "tickvals": [
                "2025-07-31T00:00:00.000000000",
                "2025-08-21T00:00:00.000000000",
                "2025-09-11T00:00:00.000000000",
                "2025-10-02T00:00:00.000000000",
                "2025-10-23T00:00:00.000000000",
                "2025-11-13T00:00:00.000000000",
                "2025-12-04T00:00:00.000000000",
                "2025-12-25T00:00:00.000000000",
                "2026-01-15T00:00:00.000000000",
                "2026-02-05T00:00:00.000000000",
                "2026-02-26T00:00:00.000000000",
                "2026-03-19T00:00:00.000000000",
                "2026-04-09T00:00:00.000000000",
                "2026-04-30T00:00:00.000000000",
                "2026-05-21T00:00:00.000000000",
                "2026-06-11T00:00:00.000000000",
                "2026-07-02T00:00:00.000000000",
                "2026-07-23T00:00:00.000000000",
                "2026-08-13T00:00:00.000000000",
                "2026-09-03T00:00:00.000000000",
                "2026-09-24T00:00:00.000000000",
                "2026-10-15T00:00:00.000000000",
                "2026-11-05T00:00:00.000000000",
                "2026-11-26T00:00:00.000000000"
                ],
                "tickformat": "%y%m%d(%a)",
                "gridcolor": "rgba(255,255,255,0.5)"
            },
            "yaxis": {
                "anchor": "x",
                "domain": [0.0, 1.0],
                "dtick": 1,
                "mirror": "ticks",
                "range": [0.0, 15.0],
                "showgrid": true,
                "showline": true,
                "side": "left",
                "tick0": 0,
                "tickfont": { "size": 10.0 },
                "ticks": "inside",
                "ticksuffix": "%",
                "type": "linear",
                "zeroline": false,
                "title": {
                "text": "Annualized ROI (%)",
                "font": { "color": "#000000", "size": 15.0 }
                },
                "gridcolor": "rgba(255,255,255,0.5)"
            },
            "annotations": [
                {
                "align": "left",
                "font": { "color": "white", "size": 10.0 },
                "opacity": 1,
                "showarrow": false,
                "text": "Log regr R\u00b2: 38.74%",
                "x": 0.661,
                "xanchor": "left",
                "xref": "paper",
                "y": 0.55,
                "yanchor": "top",
                "yref": "paper"
                },
                {
                "align": "left",
                "font": { "color": "white", "size": 10.0 },
                "opacity": 1,
                "showarrow": false,
                "text": "Annualized ROI",
                "x": 0.66,
                "xanchor": "left",
                "xref": "paper",
                "y": 0.33,
                "yanchor": "bottom",
                "yref": "paper"
                },
                {
                "align": "left",
                "font": { "color": "white", "size": 10.0 },
                "opacity": 1,
                "showarrow": false,
                "text": "Logarithmic regression",
                "x": 0.66,
                "xanchor": "left",
                "xref": "paper",
                "y": 0.223,
                "yanchor": "bottom",
                "yref": "paper"
                },
                {
                "align": "left",
                "font": { "color": "white", "size": 10.0 },
                "opacity": 1,
                "showarrow": false,
                "text": "Growth model (k=0.025, tgt=8.35%)",
                "x": 0.66,
                "xanchor": "left",
                "xref": "paper",
                "y": 0.115,
                "yanchor": "bottom",
                "yref": "paper"
                },
                {
                "align": "left",
                "font": { "color": "white", "size": 10.0 },
                "opacity": 1,
                "showarrow": false,
                "text": "Asymptotic target: 8.35%",
                "x": 0.66,
                "xanchor": "left",
                "xref": "paper",
                "y": 0.0044,
                "yanchor": "bottom",
                "yref": "paper"
                }
            ],
            "showlegend": false,
            "font": { "color": "white" },
            "legend": { "font": { "size": 15, "color": "white" } },
            "title": { "text":
                "Time-weighted rate of return ALL investments (until 261130)"
            },
            "plot_bgcolor": "black",
            "paper_bgcolor": "black"
        },
        {"responsive": true}
    )
};