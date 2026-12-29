// High-Yield Curated Questions Directly Grounded in DSCI 35600 Course Export (PDF Slides, Notebooks & Course Exams)
// Registered into MLQuestionCore to anchor every section's 25-Question Mock Exam & 100-Question Practice Bank

(function (global) {
  'use strict';
  const C = global.MLQuestionCore;
  if (!C) return;

  const highYieldTheory = [
    // Ch 1: Machine Learning Basic (Lec-01, Lec-02, Final Exam Part A)
    {
      chapter: "Machine Learning Basic",
      difficulty: "Easy",
      text: "In Machine Learning (DSCI 35600), what are 'features' and 'labels'?",
      options: [
        "Features are the input predictors (X), and labels are the output targets (Y).",
        "Features are the final accuracy metrics, and labels are column data types.",
        "Features are the test rows, and labels are the training rows.",
        "Features are unsupervised clusters, and labels are missing values."
      ],
      correctIndex: 0,
      explanation: "Features (X₁, ..., X_p) are the input predictors, and labels (Y) are the target outputs the model learns to predict."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Easy",
      text: "Why is Machine Learning considered a 'data-driven' approach?",
      options: [
        "It learns patterns directly from data rather than relying on manually hard-coded rules.",
        "It requires writing every if-else decision rule by hand.",
        "It works only on SQL databases without Python.",
        "It ignores test data completely."
      ],
      correctIndex: 0,
      explanation: "Unlike traditional programming (Rules + Data → Answers), ML learns rules/models directly from data."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Hard",
      text: "What is the theoretical optimum Bayes classifier based on (DSCI 35600 Lecture & Exam)?",
      options: [
        "Assigning each observation to the class with the highest conditional probability Pr(Y = j | X = x).",
        "Assigning every observation to the class with the largest sample size regardless of X.",
        "Minimizing Euclidean distance to K = 1 training point.",
        "Setting all regression weights equal to zero."
      ],
      correctIndex: 0,
      explanation: "The Bayes classifier minimizes expected test error by predicting the class j that maximizes conditional probability Pr(Y = j | X = x)."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Medium",
      text: "In the Bias-Variance Trade-off, what happens as model flexibility (complexity) increases?",
      options: [
        "Bias tends to decrease while Variance tends to increase.",
        "Both Bias and Variance increase simultaneously.",
        "Bias increases while Variance drops to zero.",
        "Irreducible error drops to zero."
      ],
      correctIndex: 0,
      explanation: "More flexible models fit training data more closely (lower bias) but become more sensitive to training noise (higher variance)."
    },

    // Ch 2: Linear and Polynomial Regression (Lec-03, Lec-04)
    {
      chapter: "Linear and Polynomial Regression",
      difficulty: "Medium",
      text: "Why does Ordinary Least Squares (OLS) square the residuals (y_i - ŷ_i)² instead of simply summing raw residuals (y_i - ŷ_i)?",
      options: [
        "Because positive and negative residuals would cancel each other out, and squaring penalizes larger prediction errors more heavily.",
        "Because raw residuals are always positive.",
        "Because squaring forces R² to equal 1.0.",
        "Because OLS can only be used for binary labels 0 and 1."
      ],
      correctIndex: 0,
      explanation: "Squaring prevents positive and negative errors from canceling and yields a smooth convex objective (SSE/RSS) with a unique minimum."
    },
    {
      chapter: "Linear and Polynomial Regression",
      difficulty: "Hard",
      text: "When fitting Polynomial Regression (Lec-04), how can you detect that the polynomial degree d is too high?",
      options: [
        "Training MSE becomes very small while test/validation MSE rises sharply (overfitting).",
        "Training MSE and test MSE are both extremely high and nearly equal.",
        "All fitted coefficients automatically become zero.",
        "The model produces a straight horizontal line."
      ],
      correctIndex: 0,
      explanation: "Excessive polynomial degree bends through training noise, driving training error down while test error climbs."
    },

    // Ch 3: Feature Engineering (Lec-04, Lec-11)
    {
      chapter: "Feature Engineering",
      difficulty: "Medium",
      text: "In Lecture 04 (Feature Engineering: Polynomial Regression), what is the main benefit of adding engineered polynomial terms like x² and x₁x₂?",
      options: [
        "They enable a linear regression model to capture curved, non-linear relationships and feature interactions.",
        "They eliminate the need to split data into training and testing sets.",
        "They automatically remove missing values from Pandas DataFrames.",
        "They reduce the number of columns in the feature matrix X."
      ],
      correctIndex: 0,
      explanation: "Engineering powers and cross-products lets linear models represent non-linear curves while remaining linear in the parameters."
    },

    // Ch 4: Encoding Categorical Variables (Lec-05)
    {
      chapter: "Encoding Categorical Variables",
      difficulty: "Medium",
      text: "If a categorical variable has K = 5 distinct unordered categories, how many dummy variables are needed to represent it without introducing perfect multicollinearity?",
      options: [
        "4 dummy variables (K - 1), with the omitted category serving as the baseline.",
        "5 dummy variables (K).",
        "6 dummy variables (K + 1).",
        "1 single column numbered 1 to 5."
      ],
      correctIndex: 0,
      explanation: "Using K - 1 = 4 dummy indicators avoids the Dummy Variable Trap because the 5th category is uniquely represented when all 4 indicators equal 0."
    },

    // Ch 5: Feature Scaling (Lec-06, Final Exam Part A)
    {
      chapter: "Feature Scaling",
      difficulty: "Easy",
      text: "Why is it critical to standardize or scale features before running distance-based algorithms like KNN, SVM, or K-Means (Lecture 06 & Final Exam)?",
      options: [
        "So features with larger numeric ranges do not dominate the distance calculations.",
        "Because Python cannot compute square roots on numbers larger than 100.",
        "To increase the number of rows in the training set.",
        "Because Decision Trees fail without StandardScaler."
      ],
      correctIndex: 0,
      explanation: "Without scaling, a feature spanning 0–100,000 overwhelms a feature spanning 0–1 in Euclidean/Manhattan distance formulas."
    },

    // Ch 6: L1 and L2 regularization (Machine_Learning (2).pdf, Final Exam Part A)
    {
      chapter: "L1 and L2 regularization",
      difficulty: "Medium",
      text: "In Structural Risk Minimization (Lecture 07 PDF: L1 vs L2 Regularization), what two terms does regularized training minimize?",
      options: [
        "Loss(Data | Model) + λ × Complexity(Model).",
        "Training Accuracy + Test Accuracy.",
        "Bias² - Variance.",
        "Precision × Recall."
      ],
      correctIndex: 0,
      explanation: "From Lecture 07 PDF Page 4: Regularization minimizes Loss(Data|Model) + λ × Complexity(Model) to balance data fit and simplicity."
    },
    {
      chapter: "L1 and L2 regularization",
      difficulty: "Hard",
      text: "When is Ridge Regression (L2) generally preferred over Lasso Regression (L1) (DSCI 35600 Final Exam)?",
      options: [
        "When many predictors contribute to the response with coefficients of roughly similar size (all features remain useful).",
        "When you want to drop most predictors by shrinking their coefficients to exact zero.",
        "When the target variable is unlabeled.",
        "When feature scaling has not been performed."
      ],
      correctIndex: 0,
      explanation: "Ridge shrinks all coefficients smoothly while retaining every feature, outperforming Lasso when many predictors carry real signal."
    },

    // Ch 7: Evaluating Classification model (STATISTICS__MTH_34200 (56).pdf, Final Exam Part A)
    {
      chapter: "Evaluating Classification model",
      difficulty: "Easy",
      text: "In a binary confusion matrix (Lecture 08 PDF), what does a False Positive (FP) mean?",
      options: [
        "The model predicted the positive class, but the true class is negative.",
        "The model predicted the negative class, and the true class is negative.",
        "The model predicted the negative class, but the true class is positive.",
        "The model predicted the positive class, and the true class is positive."
      ],
      correctIndex: 0,
      explanation: "False Positive (Type I error): predicted Positive when actual label is Negative."
    },
    {
      chapter: "Evaluating Classification model",
      difficulty: "Medium",
      text: "According to Lecture 08 PDF (Page 3: Thresholding), how should a classification probability threshold be chosen?",
      options: [
        "It is problem-dependent and must be tuned based on the relative cost of False Positives versus False Negatives.",
        "It must always stay fixed at 0.50 regardless of application.",
        "It should always be set to 0.99 to maximize Recall.",
        "It is determined automatically by the number of training rows."
      ],
      correctIndex: 0,
      explanation: "Lecture 08 PDF highlights that thresholds are problem-dependent and reflect how costly each mistake type (FP vs FN) is."
    },

    // Ch 8: Logistic Regression (Logistic Regression.pdf, Final Exam Part A)
    {
      chapter: "Logistic Regression",
      difficulty: "Medium",
      text: "In Logistic Regression, if the estimated coefficient β₁ for a predictor X₁ is positive (β₁ > 0), what does that imply (DSCI 35600 Final Exam)?",
      options: [
        "Increasing X₁ increases the log-odds and therefore increases the predicted probability P(Y = 1 | X).",
        "Increasing X₁ decreases the predicted probability toward 0.",
        "X₁ has zero effect on the classification outcome.",
        "The sigmoid output can exceed 1.0."
      ],
      correctIndex: 0,
      explanation: "A positive weight β₁ raises the linear logit z = β₀ + β₁X₁, which monotonically increases the sigmoid probability P(Y = 1 | X)."
    },

    // Ch 10: Decision Tree Classifier (STATISTICS__MTH_34200 (66).pdf, Final Exam Part A)
    {
      chapter: "Decision Tree Classifier",
      difficulty: "Medium",
      text: "What is a major disadvantage of a single unpruned Decision Tree (DSCI 35600 Final Exam)?",
      options: [
        "It tends to overfit the training data and has high variance.",
        "It cannot handle non-linear decision boundaries.",
        "It requires StandardScaler before fitting.",
        "It cannot be visualized."
      ],
      correctIndex: 0,
      explanation: "Unpruned trees split down to noisy leaves, creating high variance; pruning (max_depth, min_samples_leaf) or ensembling (Bagging/RF) addresses this."
    },

    // Ch 13: Bagging and Random Forest (Bagging and RF.pdf, Final Exam Part A)
    {
      chapter: "Bagging and Random Forest",
      difficulty: "Medium",
      text: "In a Random Forest, approximately what proportion of training observations are left out of each bootstrap tree (Out-of-Bag / OOB) (DSCI 35600 Final Exam)?",
      options: [
        "Roughly one-third (~33% to 36.8%).",
        "Exactly 50%.",
        "Less than 5%.",
        "Exactly 0% because every row is used."
      ],
      correctIndex: 0,
      explanation: "Each bootstrap sample omits (1 - 1/N)^N ≈ 36.8% (roughly one-third) of rows, which serve as OOB validation samples."
    },

    // Ch 14: Support Vector Machine (Support Vector Machine.pdf, kernal of SVM.pdf, Final Exam Part A)
    {
      chapter: "Support Vector Machine",
      difficulty: "Medium",
      text: "When is a 'soft margin' SVM preferred over a 'hard margin' maximal margin classifier (Lecture 17 PDF & Final Exam)?",
      options: [
        "When the classes are not perfectly linearly separable or when tolerating a few margin violations yields a wider, better-generalizing margin.",
        "When there are zero overlapping points and infinite training samples.",
        "When performing unsupervised clustering.",
        "When you want to remove the C hyperparameter completely."
      ],
      correctIndex: 0,
      explanation: "Soft margin SVMs introduce slack variables ε_i controlled by cost C, allowing minor violations for superior test generalization."
    },

    // Ch 15: Cross Validation (Cross validation.pdf, Lec-22, Final Exam Part A)
    {
      chapter: "Cross Validation",
      difficulty: "Medium",
      text: "According to Lecture 21 PDF (Cross Validation), what are the two main purposes of Cross-Validation?",
      options: [
        "Model Assessment (estimating test error/performance) and Model Selection (choosing optimal flexibility/hyperparameters).",
        "Data Collection and Video Encoding.",
        "Unsupervised Clustering and Dendrogram Plotting.",
        "Replacing missing values and One-Hot Encoding."
      ],
      correctIndex: 0,
      explanation: "Cross validation.pdf Page 2 defines CV's dual role: Model Assessment (evaluating test error) and Model Selection (tuning flexibility/hyperparameters)."
    },
    {
      chapter: "Cross Validation",
      difficulty: "Medium",
      text: "What is a key advantage of RandomizedSearchCV over GridSearchCV covered in Lecture 22 and the Final Exam?",
      options: [
        "It is much faster when the hyperparameter search space is very large because it evaluates a fixed random budget of combinations rather than every grid point.",
        "It always tests more combinations than GridSearchCV.",
        "It does not use cross-validation folds.",
        "It eliminates the need for a training dataset."
      ],
      correctIndex: 0,
      explanation: "In Lec-22 grid_search_lecture.ipynb, RandomizedSearchCV samples `n_iter` random hyperparameter settings, drastically saving compute on large search spaces."
    },

    // Ch 16: Unsupervised machine learning (Unsupervised_ML.pdf, Final Exam Part A)
    {
      chapter: "Unsupervised machine learning",
      difficulty: "Medium",
      text: "According to Lecture 23 PDF (Unsupervised Learning, Page 3), why is evaluating Unsupervised Learning harder than Supervised Learning?",
      options: [
        "Because there is no ground-truth label Y and no single universally accepted validation mechanism, making assessment more subjective.",
        "Because unsupervised models cannot run in scikit-learn.",
        "Because unsupervised datasets never contain numeric features.",
        "Because K-Means requires labeled targets."
      ],
      correctIndex: 0,
      explanation: "Unsupervised_ML.pdf Page 3 emphasizes that unsupervised learning is exploratory with no label Y to directly measure prediction accuracy."
    },
    {
      chapter: "Unsupervised machine learning",
      difficulty: "Medium",
      text: "Which statement about Hierarchical (Agglomerative) Clustering is correct (Lecture 23 PDF, Lec-24 Notebook & Final Exam)?",
      options: [
        "Its dendrogram tree can be cut at different heights to obtain different numbers of clusters without re-running from scratch.",
        "It requires ground-truth class labels Y during training.",
        "It can only produce exactly 2 clusters.",
        "It minimizes Linear Regression RSS."
      ],
      correctIndex: 0,
      explanation: "Hierarchical clustering builds a nested tree (dendrogram); slicing horizontally at different heights yields any desired number of clusters."
    },
    {
      chapter: "Unsupervised machine learning",
      difficulty: "Easy",
      text: "Which three real-world applications of Unsupervised Learning are highlighted in Lecture 23 PDF (Page 4)?",
      options: [
        "Targeted Ads (shopper segments), Recommendation Systems (similar user preferences), and Anomaly Detection (identifying rare unusual events).",
        "OLS House Pricing, Titanic Survival, and Linear Equations.",
        "HTML Styling, CSS Grid, and Web Audio.",
        "Binary Thresholding, Confusion Matrix, and ROC-AUC."
      ],
      correctIndex: 0,
      explanation: "Unsupervised_ML.pdf Page 4 explicitly lists Targeted Ads, Recommendation Systems, and Anomaly Detection."
    }
  ];

  const highYieldCode = [
    // Python Tutorials & Basics (Welcome Week QTI + Python Tutorials 01-06)
    {
      chapter: "Machine Learning Basic",
      difficulty: "Easy",
      text: "In Python (Tutorial 01 & Course Review Quiz), what does index `-1` access in a list `models = ['LR', 'KNN', 'SVM']`?",
      options: [
        "The last element (`'SVM'`).",
        "The first element (`'LR'`).",
        "It deletes the list.",
        "It raises an `IndexError`."
      ],
      correctIndex: 0,
      explanation: "Negative indexing in Python counts from the end, so `models[-1]` returns `'SVM'`."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Easy",
      text: "What is the key difference between a Python `list` and a NumPy `ndarray` (Tutorial 04 & Course Review Quiz)?",
      options: [
        "NumPy arrays support fast element-wise mathematical operations directly, whereas Python lists do not.",
        "Python lists are faster than NumPy arrays for matrix multiplication.",
        "NumPy arrays cannot store floats.",
        "Python lists support `.reshape()` natively."
      ],
      correctIndex: 0,
      explanation: "NumPy arrays perform vectorized element-wise arithmetic (`arr * 2`, `arr[arr > 3]`) in C, unlike standard Python lists."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Easy",
      text: "What does `np.random.seed(42)` accomplish in NumPy / ML notebooks (Tutorial 04 & Review Quiz)?",
      options: [
        "Ensures reproducibility so random numbers and splits produce identical results on every run.",
        "Generates 42 new features automatically.",
        "Limits arrays to 42 rows.",
        "Clears all variables from memory."
      ],
      correctIndex: 0,
      explanation: "Setting a fixed seed makes pseudo-random generation deterministic and reproducible."
    },
    // Lec-14 / Lec-15 Voting Classifier Notebook
    {
      chapter: "Voting Classifier",
      difficulty: "Medium",
      text: "In `15 - Voting Classifier - Titanic.ipynb`, which three base classifiers are combined inside `VotingClassifier`?",
      options: [
        "`LogisticRegression`, `KNeighborsClassifier`, and `DecisionTreeClassifier`.",
        "`KMeans`, `PCA`, and `LinearRegression`.",
        "`StandardScaler`, `OneHotEncoder`, and `LabelEncoder`.",
        "`GridSearchCV`, `KFold`, and `resample`."
      ],
      correctIndex: 0,
      explanation: "Lecture 15 combines `LogisticRegression`, `KNeighborsClassifier`, and `DecisionTreeClassifier` into a `VotingClassifier` on Titanic."
    },
    // Lec-22 GridSearch & RandomizedSearchCV Notebook
    {
      chapter: "Cross Validation",
      difficulty: "Medium",
      text: "In `Lec-22 grid_search_lecture.ipynb`, how do you import and run `RandomizedSearchCV` to test `n_iter=5` random hyperparameter combinations with 5-fold CV?",
      options: [
        "`from sklearn.model_selection import RandomizedSearchCV; rs = RandomizedSearchCV(svm.SVC(), param_dist, cv=5, n_iter=5).fit(X, y)`",
        "`from sklearn.metrics import RandomizedSearchCV; rs = RandomizedSearchCV(svm.SVC(), k=5)`",
        "`GridSearchCV(svm.SVC(), random=True, n_iter=5).fit(X, y)`",
        "`cross_val_score(svm.SVC(), param_dist, n_iter=5)`"
      ],
      correctIndex: 0,
      explanation: "Lecture 22 imports `RandomizedSearchCV` from `sklearn.model_selection` with `n_iter` controlling how many random parameter sets are evaluated."
    },
    // Lec-24 KMeans & AgglomerativeClustering Notebook
    {
      chapter: "Unsupervised machine learning",
      difficulty: "Medium",
      text: "In `Lec-24_KMeans_Clustering.ipynb`, which scikit-learn class is imported alongside `KMeans` to perform hierarchical clustering?",
      options: [
        "`from sklearn.cluster import AgglomerativeClustering`",
        "`from sklearn.tree import HierarchicalTree`",
        "`from sklearn.decomposition import DendrogramCluster`",
        "`from sklearn.ensemble import ClusterForest`"
      ],
      correctIndex: 0,
      explanation: "Lecture 24 imports `from sklearn.cluster import AgglomerativeClustering` alongside `KMeans` on `make_blobs` and `load_iris`."
    },
    {
      chapter: "K mean Clustering",
      difficulty: "Easy",
      text: "In `Lec-24_KMeans_Clustering.ipynb`, which scikit-learn dataset generators/loaders are used to demonstrate `KMeans`?",
      options: [
        "`make_blobs` and `load_iris` from `sklearn.datasets`.",
        "`LinearRegression` and `Lasso` from `sklearn.linear_model`.",
        "`confusion_matrix` and `classification_report` from `sklearn.metrics`.",
        "`train_test_split` and `GridSearchCV` from `sklearn.model_selection`."
      ],
      correctIndex: 0,
      explanation: "Lecture 24 demonstrates K-Means on synthetic clusters from `make_blobs` and real flower measurements from `load_iris`."
    }
  ];

  C.registerCurated('theory', highYieldTheory);
  C.registerCurated('code', highYieldCode);
})(typeof window !== 'undefined' ? window : globalThis);
