---
title:          "CarbonNovo: Joint Design of Protein Structure and Sequence Using a Unified Energy-based Model"
date:           2024-05-12 00:01:00 +0800
selected:       false
pub:            "International Conference on Machine Learning (ICML)"
# pub_pre:        "Submitted to "
# pub_post:       'Under review.'
# pub_last:       ' <span class="badge badge-pill badge-publication badge-success">Spotlight</span>'
pub_date:       "2024"

venue: ICML
kind: conference
summary: >-
  CarbonNovo uses a shared energy model to generate a protein’s structure and amino acid sequence together.

abstract: >-
  We propose CarbonNovo, a unified energy-based model for jointly generating protein structure and sequence. Specifically, we leverage a score-based generative model and Markov Random Fields for describing the energy landscape of protein structure and sequence. In CarbonNovo, the structure and sequence design module communicates at each diffusion step, encouraging the generation of more coherent structure-sequence pairs. Moreover, the unified framework allows for incorporating the protein language models as evolutionary constraints for generated proteins.
cover:          /assets/images/covers/CarbonNovo.png
authors:
  - Milong Ren
  - Tian Zhu
  - Haicang Zhang
links:
  paper: https://openreview.net/pdf?id=FSxTEvuFa7
  Code: https://github.com/CarbonMatrixLab/carbonnovo
bibtex: |-
  @inproceedings{pmlr-v235-ren24e,
    title = {{CarbonNovo: Joint Design of Protein Structure and Sequence Using a Unified Energy-based Model}},
    author = {Milong Ren and Tian Zhu and Haicang Zhang},
    year = {2024},
    booktitle = {Proceedings of the 41st International Conference on Machine Learning},
    series = {Proceedings of Machine Learning Research},
    volume = {235},
    publisher = {PMLR},
    pages = {42462--42483},
    url = {https://proceedings.mlr.press/v235/ren24e.html}
  }
---
