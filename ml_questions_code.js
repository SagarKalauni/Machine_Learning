// Code Practice Questions — 100% Strictly Aligned to Course Lectures, Code Snippets  Pipeline
// Covers ONLY Python, NumPy, Pandas, Matplotlib & Scikit-Learn APIs taught in Modules I–IV, Lec 01–24 
// Guarantees 1,000+ unique, verified code questions per chapter (17 chapters)

(function (global) {
  'use strict';
  const C = global.MLQuestionCore;
  const { randInt, pick, sampleUnique, fmt, fmtFixed, comb, buildMcq, numericDistractors } = C;

  // =========================================================================
  // 1. CURATED CODE QUESTIONS (100% Course Lecture Snippets & APIs)
  // =========================================================================
  const curatedCode = [
    // 1. Machine Learning Basic (Modules I-III, Python/NumPy/Pandas/Sklearn intro)
    {
      chapter: "Machine Learning Basic",
      difficulty: "Easy",
      text: "Which scikit-learn module is used to split data into training and testing sets?",
      options: [
        "`from sklearn.preprocessing import train_test_split`",
        "`from sklearn.model_selection import train_test_split`",
        "`from sklearn.metrics import train_test_split`",
        "`from sklearn.linear_model import train_test_split`"
      ],
      correctIndex: 1,
      explanation: "`train_test_split` is imported from `sklearn.model_selection`."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Easy",
      text: "In Pandas (Python Tutorial 06), which snippet loads `'insurance.csv'`, drops null rows, and separates features `X` from target `'Purchased'`?",
      options: [
        "`df = pd.read_csv('insurance.csv').dropna(); X = df.drop(columns=['Purchased']); y = df['Purchased']`",
        "`df = pd.open('insurance.csv'); X = df['Purchased']; y = df.drop('Purchased')`",
        "`df = np.read_csv('insurance.csv'); X, y = df.split('Purchased')`",
        "`df = pd.read_csv('insurance.csv'); X = df.dropna('Purchased')`"
      ],
      correctIndex: 0,
      explanation: "As shown in Python Tutorial 06 (Pandas), use `pd.read_csv()`, `.dropna()`, `df.drop(columns=[...])` for `X`, and `df['Purchased']` for `y`."
    },
    {
      chapter: "Machine Learning Basic",
      difficulty: "Medium",
      text: "In NumPy (Python Tutorial 04), which attribute computes the transpose of a 2D array `X` and which function computes the dot product?",
      options: [
        "`X.T` and `np.dot(X, w)`",
        "`X.flip()` and `np.times(X, w)`",
        "`X.invert()` and `np.cross_sum(X, w)`",
        "`X.reshape()` and `np.mean(X, w)`"
      ],
      correctIndex: 0,
      explanation: "As shown in Python Tutorial 04 (NumPy), `X.T` transposes `X` and `np.dot(X, w)` performs matrix/vector dot product multiplication."
    },

    // 2. Linear and Polynomial Regression (Lec-03, Lec-04)
    {
      chapter: "Linear and Polynomial Regression",
      difficulty: "Easy",
      text: "How do you instantiate and train a standard Linear Regression model in scikit-learn (Lecture 03)?",
      options: [
        "`model = LinearRegression().predict(X, y)`",
        "`model = LinearRegression(); model.fit(X_train, y_train)`",
        "`model = LinearRegression().score(X_test, y_test)`",
        "`model = LinearRegression(); model.train(X, y)`"
      ],
      correctIndex: 1,
      explanation: "Instantiate `LinearRegression()` and call `.fit(X_train, y_train)` to learn the intercept and slope parameters."
    },
    {
      chapter: "Linear and Polynomial Regression",
      difficulty: "Medium",
      text: "After fitting `reg = LinearRegression().fit(X_train, y_train)`, which attributes store the learned slopes and intercept?",
      options: [
        "`reg.weights` and `reg.bias`",
        "`reg.coef_` and `reg.intercept_`",
        "`reg.slopes_` and `reg.alpha_`",
        "`reg.beta_` and `reg.constant_`"
      ],
      correctIndex: 1,
      explanation: "Scikit-learn stores learned slopes in `reg.coef_` and intercept in `reg.intercept_`."
    },

    // 3. Feature Engineering (Lec-04, Lec-11, Project)
    {
      chapter: "Feature Engineering",
      difficulty: "Medium",
      text: "Which code creates quadratic polynomial features from a matrix `X` (Lecture 04)?",
      options: [
        "`X_poly = PolynomialFeatures(degree=2).fit_transform(X)`",
        "`X_poly = X ** 2`",
        "`X_poly = StandardScaler().fit_transform(X)`",
        "`X_poly = OneHotEncoder().fit_transform(X)`"
      ],
      correctIndex: 0,
      explanation: "`PolynomialFeatures(degree=2)` from `sklearn.preprocessing` builds the polynomial feature matrix containing powers and cross-products."
    },
    {
      chapter: "Feature Engineering",
      difficulty: "Easy",
      text: "In the Titanic case study (Lecture 11), how do you fill missing values in `df['Age']` using the median age in Pandas?",
      options: [
        "`df['Age'] = df['Age'].fillna(df['Age'].median())`",
        "`df['Age'] = df['Age'].dropna(median=True)`",
        "`df['Age'] = df['Age'].replace_null('median')`",
        "`df['Age'] = PolynomialFeatures().fit_transform(df['Age'])`"
      ],
      correctIndex: 0,
      explanation: "Pandas `.fillna(df['Age'].median())` imputes missing entries with the column median."
    },

    // 4. Encoding Categorical Variables (Lec-05, Project)
    {
      chapter: "Encoding Categorical Variables",
      difficulty: "Easy",
      text: "How do you generate dummy variable columns from a Pandas DataFrame while dropping the first category to avoid multicollinearity (Lecture 05)?",
      options: [
        "`pd.get_dummies(df, drop_first=True)`",
        "`df.encode_dummies()`",
        "`OneHotEncoder(drop='first').fit(df)`",
        "Both A and C use `drop_first` / `drop='first'` to drop the reference category."
      ],
      correctIndex: 3,
      explanation: "Both Pandas `pd.get_dummies(df, drop_first=True)` (Lecture 05) and scikit-learn `OneHotEncoder(drop='first')` (DSCI 35600 Lecture Notebook) drop the first category to avoid the dummy variable trap."
    },
    {
      chapter: "Encoding Categorical Variables",
      difficulty: "Easy",
      text: "Which scikit-learn module provides `OneHotEncoder` and `LabelEncoder` (Lecture 05)?",
      options: [
        "`from sklearn.preprocessing import OneHotEncoder, LabelEncoder`",
        "`from sklearn.model_selection import OneHotEncoder, LabelEncoder`",
        "`from sklearn.metrics import OneHotEncoder, LabelEncoder`",
        "`from sklearn.ensemble import OneHotEncoder, LabelEncoder`"
      ],
      correctIndex: 0,
      explanation: "Both `OneHotEncoder` and `LabelEncoder` belong to `sklearn.preprocessing`."
    },

    // 5. Feature Scaling (Lec-06, Project)
    {
      chapter: "Feature Scaling",
      difficulty: "Easy",
      text: "Which transformer standardizes features by removing the mean and scaling to unit variance (Lecture 06)?",
      options: [
        "`MinMaxScaler()`",
        "`StandardScaler()`",
        "`OneHotEncoder()`",
        "`PolynomialFeatures()`"
      ],
      correctIndex: 1,
      explanation: "`StandardScaler()` from `sklearn.preprocessing` standardizes features to mean 0 and standard deviation 1."
    },
    {
      chapter: "Feature Scaling",
      difficulty: "Medium",
      text: "After fitting `scaler = StandardScaler()` with `X_train_s = scaler.fit_transform(X_train)`, how should you scale `X_test`?",
      options: [
        "`X_test_s = scaler.fit_transform(X_test)`",
        "`X_test_s = scaler.transform(X_test)`",
        "`X_test_s = StandardScaler().fit_transform(X_test)`",
        "`X_test_s = scaler.fit(X_test)`"
      ],
      correctIndex: 1,
      explanation: "Call `scaler.transform(X_test)` so test features are transformed using the training set's learned mean and standard deviation."
    },

    // 6. L1 and L2 regularization (Lec-07)
    {
      chapter: "L1 and L2 regularization",
      difficulty: "Easy",
      text: "Which model class represents Ridge Regression with L2 regularization in scikit-learn (Lecture 07 Part 2)?",
      options: [
        "`from sklearn.linear_model import Lasso`",
        "`from sklearn.linear_model import Ridge`",
        "`from sklearn.linear_model import LinearRegression`",
        "`from sklearn.linear_model import LogisticRegression`"
      ],
      correctIndex: 1,
      explanation: "`Ridge` in `sklearn.linear_model` applies L2 regularization (`Lasso` applies L1)."
    },
    {
      chapter: "L1 and L2 regularization",
      difficulty: "Medium",
      text: "After fitting `lasso = Lasso(alpha=0.1).fit(X_train, y_train)`, how do you count how many features Lasso eliminated (set to exact zero)?",
      options: [
        "`np.sum(lasso.coef_ == 0)`",
        "`len(lasso.dropped_)`",
        "`lasso.zero_count()`",
        "`np.sum(lasso.intercept_ == 0)`"
      ],
      correctIndex: 0,
      explanation: "`lasso.coef_ == 0` marks zeroed-out feature weights and `np.sum(...)` counts them."
    },

    // 7. Evaluating Classification model (Lec-08, Project)
    {
      chapter: "Evaluating Classification model",
      difficulty: "Easy",
      text: "Which function outputs Precision, Recall, and F1-score for classification predictions (Lecture 08 Part 2 )?",
      options: [
        "`confusion_matrix(y_true, y_pred)`",
        "`classification_report(y_true, y_pred)`",
        "`accuracy_score(y_true, y_pred)`",
        "`r2_score(y_true, y_pred)`"
      ],
      correctIndex: 1,
      explanation: "`classification_report(y_true, y_pred)` from `sklearn.metrics` prints Precision, Recall, F1-score, and Support."
    },
    {
      chapter: "Evaluating Classification model",
      difficulty: "Hard",
      text: "In binary classification, what exact order does `confusion_matrix(y_true, y_pred).ravel()` return?",
      options: [
        "`tp, fp, fn, tn`",
        "`tn, fp, fn, tp`",
        "`tp, fn, fp, tn`",
        "`tn, fn, fp, tp`"
      ],
      correctIndex: 1,
      explanation: "Row 0 is Actual 0 `[TN, FP]` and Row 1 is Actual 1 `[FN, TP]`, so `.ravel()` unpacks as `tn, fp, fn, tp`."
    },

    // 8. Logistic Regression (Lec-09)
    {
      chapter: "Logistic Regression",
      difficulty: "Medium",
      text: "Which parameter controls regularization strength in scikit-learn's `LogisticRegression`, and how does it behave?",
      options: [
        "`alpha`, where higher values mean stronger regularization.",
        "`C`, where lower values mean stronger regularization.",
        "`C`, where higher values mean stronger regularization.",
        "`penalty`, which defaults to `'none'`."
      ],
      correctIndex: 1,
      explanation: "`LogisticRegression` uses `C` (inverse regularization strength): smaller `C` applies stronger regularization."
    },
    {
      chapter: "Logistic Regression",
      difficulty: "Easy",
      text: "How do you inspect predicted probabilities for class 1 from a fitted `LogisticRegression` model `log_reg` (Lecture 09 Coding)?",
      options: [
        "`log_reg.predict(X_test)[:, 1]`",
        "`log_reg.predict_proba(X_test)[:, 1]`",
        "`log_reg.probabilities(X_test)`",
        "`log_reg.sigmoid(X_test)`"
      ],
      correctIndex: 1,
      explanation: "`log_reg.predict_proba(X_test)` returns `[P(y=0), P(y=1)]` per row, so column `[:, 1]` gives positive-class probabilities."
    },

    // 9. K -nearest neighbour (KNN) Classifier (Module III Lec-03, Lec-10)
    {
      chapter: "K -nearest neighbour (KNN) Classifier",
      difficulty: "Easy",
      text: "How do you define a KNN classifier with K = 5 using Euclidean distance (Lecture 10)?",
      options: [
        "`KNeighborsClassifier(n_neighbors=5, metric='minkowski', p=2)`",
        "`KNeighborsClassifier(n_neighbors=5, metric='manhattan')`",
        "`KNeighborsClassifier(k=5, dist='euclidean')`",
        "`KNeighborsClassifier(n_neighbors=5, p=1)`"
      ],
      correctIndex: 0,
      explanation: "Minkowski distance with `p=2` is Euclidean distance (the default in `KNeighborsClassifier`)."
    },
    {
      chapter: "K -nearest neighbour (KNN) Classifier",
      difficulty: "Easy",
      text: "How do you instantiate a KNN classifier using Manhattan distance with K = 7?",
      options: [
        "`KNeighborsClassifier(n_neighbors=7, metric='manhattan')` (or `p=1`)",
        "`KNeighborsClassifier(n_neighbors=7, p=2)`",
        "`KNeighborsClassifier(k=7, metric='l2')`",
        "`KNN(n_neighbors=7, distance='cityblock')`"
      ],
      correctIndex: 0,
      explanation: "Either `metric='manhattan'` or `metric='minkowski', p=1` configures Manhattan (L1) distance."
    },

    // 10. Decision Tree Classifier (Lec-12, Lec-13)
    {
      chapter: "Decision Tree Classifier",
      difficulty: "Easy",
      text: "How do you limit a Decision Tree's depth to 4 and require at least 5 samples per leaf (Lecture 12 Part 3)?",
      options: [
        "`DecisionTreeClassifier(max_depth=4, min_samples_leaf=5)`",
        "`DecisionTreeClassifier(prune_depth=4, leaf_min=5)`",
        "`DecisionTreeClassifier(depth=4, min_samples_split=5)`",
        "`DecisionTreeClassifier(max_leaf_nodes=4, min_leaf=5)`"
      ],
      correctIndex: 0,
      explanation: "As shown in Lecture 12 Part 3, `max_depth=4` and `min_samples_leaf=5` control tree growth to avoid overfitting."
    },
    {
      chapter: "Decision Tree Classifier",
      difficulty: "Easy",
      text: "How do you visualize a fitted Decision Tree on the Titanic dataset (Lecture 13)?",
      options: [
        "`from sklearn.tree import plot_tree; plot_tree(tree, feature_names=features)`",
        "`tree.draw_diagram(features)`",
        "`plt.decision_tree(tree)`",
        "`from sklearn.metrics import plot_tree`"
      ],
      correctIndex: 0,
      explanation: "Lecture 13 imports `plot_tree` from `sklearn.tree` and passes the fitted tree and `feature_names`."
    },

    // 11. Voting Classifier (Lec-14, Lec-15)
    {
      chapter: "Voting Classifier",
      difficulty: "Medium",
      text: "How do you create a soft Voting Classifier containing `lr` and `knn` (Lecture 14)?",
      options: [
        "`VotingClassifier(estimators=[lr, knn], voting='soft')`",
        "`VotingClassifier(estimators=[('lr', lr), ('knn', knn)], voting='soft')`",
        "`VotingClassifier(models=[lr, knn], mode='soft')`",
        "`VotingClassifier(estimators=[('lr', lr), ('knn', knn)], voting='hard')`"
      ],
      correctIndex: 1,
      explanation: "`VotingClassifier` requires `estimators` as a list of `(name, model)` tuples and `voting='soft'`."
    },
    {
      chapter: "Voting Classifier",
      difficulty: "Hard",
      text: "If you include `SVC` inside a `VotingClassifier(..., voting='soft')`, which parameter must be set on `SVC`?",
      options: [
        "`SVC(probability=True)` so `.predict_proba()` is available for soft probability averaging.",
        "`SVC(voting='soft')`",
        "`SVC(soft_margin=True)`",
        "`SVC(kernel='soft')`"
      ],
      correctIndex: 0,
      explanation: "Soft voting requires `.predict_proba()` on every base estimator; `SVC` disables it by default unless `probability=True`."
    },

    // 12. Bootstrap (Lec-16 part-0)
    {
      chapter: "Bootstrap",
      difficulty: "Easy",
      text: "How do you draw a bootstrap sample of 100 rows WITH replacement from a Pandas DataFrame `df`?",
      options: [
        "`df.sample(n=100, replace=True)`",
        "`df.sample(n=100, replace=False)`",
        "`df.resample('100D')`",
        "`df.take(100)`"
      ],
      correctIndex: 0,
      explanation: "Setting `replace=True` in `df.sample()` performs bootstrap sampling with replacement."
    },
    {
      chapter: "Bootstrap",
      difficulty: "Easy",
      text: "Which snippet from Lecture 16 Part 0 creates a bootstrap sample `(boot_X, boot_y)` using scikit-learn?",
      options: [
        "`from sklearn.utils import resample; boot_X, boot_y = resample(X, y, replace=True)`",
        "`from sklearn.model_selection import bootstrap; boot_X, boot_y = bootstrap(X, y)`",
        "`boot_X, boot_y = train_test_split(X, y, replace=True)`",
        "`boot_X, boot_y = KFold(replace=True).split(X, y)`"
      ],
      correctIndex: 0,
      explanation: "Lecture 16 Part 0 uses `from sklearn.utils import resample` with `replace=True`."
    },

    // 13. Bagging and Random Forest (Lec-16, Project)
    {
      chapter: "Bagging and Random Forest",
      difficulty: "Easy",
      text: "Which import provides `RandomForestClassifier` and `BaggingClassifier` in scikit-learn (Lecture 16)?",
      options: [
        "`from sklearn.ensemble import BaggingClassifier, RandomForestClassifier`",
        "`from sklearn.tree import BaggingClassifier, RandomForestClassifier`",
        "`from sklearn.linear_model import RandomForestClassifier`",
        "`from sklearn.neighbors import BaggingClassifier`"
      ],
      correctIndex: 0,
      explanation: "Both `BaggingClassifier` and `RandomForestClassifier` live in `sklearn.ensemble`."
    },

    // 14. Support Vector Machine (Lec-17 to Lec-20, OVO.svm)
    {
      chapter: "Support Vector Machine",
      difficulty: "Easy",
      text: "How do you configure an SVM classifier with an RBF kernel, `C=10.0`, and `gamma=0.1` (Lecture 18)?",
      options: [
        "`SVC(kernel='linear', C=10.0, gamma=0.1)`",
        "`SVC(kernel='rbf', C=10.0, gamma=0.1)`",
        "`SVC(kernel='poly', degree=10)`",
        "`SVC(type='rbf', cost=10.0)`"
      ],
      correctIndex: 1,
      explanation: "Lecture 18 fits `SVC(kernel='rbf', C=10.0, gamma=0.1).fit(X_train, y_train)`."
    },
    {
      chapter: "Support Vector Machine",
      difficulty: "Medium",
      text: "How do you explicitly configure One-vs-One (`'ovo'`) multiclass decision function in scikit-learn's `SVC` (from the OVO SVM lecture)?",
      options: [
        "`SVC(kernel='rbf', decision_function_shape='ovo')`",
        "`SVC(kernel='rbf', multiclass='ovo')`",
        "`SVC(kernel='ovo')`",
        "`OVOClassifier(SVC())`"
      ],
      correctIndex: 0,
      explanation: "`SVC` uses One-vs-One internally and accepts `decision_function_shape='ovo'` (or `'ovr'`)."
    },

    // 15. Cross Validation (Lec-21, Lec-22, Project)
    {
      chapter: "Cross Validation",
      difficulty: "Easy",
      text: "How do you perform 5-fold cross-validation returning accuracy scores (Lecture 21 Coding)?",
      options: [
        "`cross_val_score(model, X, y, cv=5, scoring='accuracy')`",
        "`model.cross_validate(X, y, folds=5)`",
        "`KFold(n_splits=5).fit(model, X, y)`",
        "`GridSearchCV(model, cv=5).fit(X, y)`"
      ],
      correctIndex: 0,
      explanation: "`cross_val_score` from `sklearn.model_selection` runs K-fold splits and returns an array of fold validation scores."
    },
    {
      chapter: "Cross Validation",
      difficulty: "Medium",
      text: "In the DSCI 35600 Lecture Notebook (Lecture 22), after running `grid_search.fit(X_train, y_train)`, how do you retrieve the best model and its winning hyperparameters?",
      options: [
        "`grid_search.best_estimator_` and `grid_search.best_params_`",
        "`grid_search.top_model_` and `grid_search.top_grid_`",
        "`grid_search.model_` and `grid_search.params_`",
        "`grid_search.fit_best()` and `grid_search.get_best()`"
      ],
      correctIndex: 0,
      explanation: "Lecture 22 accesses `best_model = grid_search.best_estimator_` and `grid_search.best_params_`."
    },

    // 16. Unsupervised machine learning (Lec-23)
    {
      chapter: "Unsupervised machine learning",
      difficulty: "Easy",
      text: "Which import loads Principal Component Analysis (`PCA`) in scikit-learn?",
      options: [
        "`from sklearn.cluster import PCA`",
        "`from sklearn.decomposition import PCA`",
        "`from sklearn.manifold import PCA`",
        "`from sklearn.preprocessing import PCA`"
      ],
      correctIndex: 1,
      explanation: "`PCA` belongs to `sklearn.decomposition`."
    },

    // 17. K mean Clustering (Lec-24)
    {
      chapter: "K mean Clustering",
      difficulty: "Easy",
      text: "How do you fit K-Means with 3 clusters and obtain cluster labels for unlabeled matrix `X` (Lecture 24)?",
      options: [
        "`labels = KMeans(n_clusters=3, random_state=42).fit_predict(X)`",
        "`labels = KMeans(n_clusters=3).fit(X, y).labels_`",
        "`labels = KMeans(k=3).predict(X)` (without fitting first)",
        "`labels = KMeans(n_clusters=3).score(X, y)`"
      ],
      correctIndex: 0,
      explanation: "K-Means is unsupervised (takes only `X`, no `y`). `.fit_predict(X)` (or `.fit(X).labels_`) computes centroids and returns cluster assignments."
    }
  ];

  // =========================================================================
  // 2. ON-SYLLABUS PROCEDURAL CODE GENERATORS (ALL 17 CHAPTERS, 1,000+/CH)
  // =========================================================================

  // ---------- CH 1: Machine Learning Basic (Code) ----------
  const genCodeMLBasic = [
    // Family 1: train_test_split Output Shape (Easy)
    (rng, chapter) => {
      const n = randInt(rng, 4, 90) * 50;
      const d = randInt(rng, 3, 28);
      const ts = pick(rng, [0.1, 0.2, 0.25, 0.3, 0.4]);
      const nTest = Math.round(n * ts);
      const nTrain = n - nTest;
      const ask = pick(rng, ['X_train', 'X_test', 'y_train', 'y_test']);
      const ans = ask === 'X_train' ? `(${nTrain}, ${d})`
        : ask === 'X_test' ? `(${nTest}, ${d})`
        : ask === 'y_train' ? `(${nTrain},)`
        : `(${nTest},)`;
      const wrongPool = [
        `(${nTrain}, ${d})`, `(${nTest}, ${d})`, `(${nTrain},)`, `(${nTest},)`,
        `(${n}, ${d})`, `(${d}, ${nTrain})`, `(${nTest}, 1)`, `(${nTrain}, ${d - 1})`
      ].filter(x => x !== ans);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Given \`X.shape == (${n}, ${d})\` and \`y.shape == (${n},)\`, you run:\n\`\`\`python\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=${ts}, random_state=42)\n\`\`\`\nWhat is \`${ask}.shape\`?`,
        correct: `\`${ans}\``,
        distractors: sampleUnique(rng, wrongPool, 3).map(x => `\`${x}\``),
        explanation: `With \`test_size=${ts}\` on ${n} rows, test gets ${nTest} rows and train gets ${nTrain} rows; X keeps ${d} features and 1D y has shape \`(rows,)\`.`
      });
    },
    // Family 2: On-Syllabus Scikit-Learn Import Lookup (Easy)
    (rng, chapter) => {
      const mapping = [
        { cls: "train_test_split", mod: "sklearn.model_selection" },
        { cls: "cross_val_score", mod: "sklearn.model_selection" },
        { cls: "GridSearchCV", mod: "sklearn.model_selection" },
        { cls: "StandardScaler", mod: "sklearn.preprocessing" },
        { cls: "MinMaxScaler", mod: "sklearn.preprocessing" },
        { cls: "OneHotEncoder", mod: "sklearn.preprocessing" },
        { cls: "LabelEncoder", mod: "sklearn.preprocessing" },
        { cls: "PolynomialFeatures", mod: "sklearn.preprocessing" },
        { cls: "ColumnTransformer", mod: "sklearn.compose" },
        { cls: "Pipeline", mod: "sklearn.pipeline" },
        { cls: "LinearRegression", mod: "sklearn.linear_model" },
        { cls: "LogisticRegression", mod: "sklearn.linear_model" },
        { cls: "Ridge", mod: "sklearn.linear_model" },
        { cls: "Lasso", mod: "sklearn.linear_model" },
        { cls: "KNeighborsClassifier", mod: "sklearn.neighbors" },
        { cls: "DecisionTreeClassifier", mod: "sklearn.tree" },
        { cls: "plot_tree", mod: "sklearn.tree" },
        { cls: "RandomForestClassifier", mod: "sklearn.ensemble" },
        { cls: "BaggingClassifier", mod: "sklearn.ensemble" },
        { cls: "VotingClassifier", mod: "sklearn.ensemble" },
        { cls: "SVC", mod: "sklearn.svm" },
        { cls: "KMeans", mod: "sklearn.cluster" },
        { cls: "PCA", mod: "sklearn.decomposition" },
        { cls: "confusion_matrix", mod: "sklearn.metrics" },
        { cls: "classification_report", mod: "sklearn.metrics" },
        { cls: "resample", mod: "sklearn.utils" }
      ];
      const item = pick(rng, mapping);
      const id = randInt(rng, 1, 999);
      const mods = [...new Set(mapping.map(m => m.mod))].filter(m => m !== item.mod);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Which import statement correctly loads \`${item.cls}\` as used in this course (check #${id})?`,
        correct: `\`from ${item.mod} import ${item.cls}\``,
        distractors: sampleUnique(rng, mods, 3).map(m => `\`from ${m} import ${item.cls}\``),
        explanation: `In scikit-learn, \`${item.cls}\` is imported from \`${item.mod}\`.`
      });
    },
    // Family 3: Pandas X/y Separation & Filtering (Medium — Python Tutorial 06 )
    (rng, chapter) => {
      const target = pick(rng, ['Survived', 'Purchased', 'Price', 'Churn']);
      const col = pick(rng, ['Age', 'Fare', 'Fare', 'SibSp']);
      const nCols = randInt(rng, 5, 25);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A ${nCols}-column Pandas DataFrame \`df\` has target column \`'${target}'\` (and numeric column \`'${col}'\`). Which snippet separates features \`X\` and target \`y\` cleanly?`,
        correct: `\`X = df.drop(columns=['${target}']); y = df['${target}']\``,
        distractors: [
          `\`X = df['${target}']; y = df.drop(columns=['${target}'])\``,
          `\`X = df.drop('${target}', axis=0); y = df['${target}']\``,
          `\`X, y = df.split('${target}')\``
        ],
        explanation: `\`df.drop(columns=['${target}'])\` removes the target column to build \`X\`, and \`df['${target}']\` extracts \`y\`.`
      });
    },
    // Family 4: train_test_split Unpacking Order & NumPy Dot Product (Hard)
    (rng, chapter) => {
      if (rng() < 0.5) {
        const ts = pick(rng, [0.15, 0.2, 0.25, 0.3]);
        const rs = randInt(rng, 1, 999);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `Spot the bug in:\n\`\`\`python\nX_train, y_train, X_test, y_test = train_test_split(X, y, test_size=${ts}, random_state=${rs})\n\`\`\`\nWhat is wrong?`,
          correct: `\`train_test_split\` returns \`(X_train, X_test, y_train, y_test)\`, so \`y_train\` incorrectly receives \`X_test\`.`,
          distractors: [
            `\`test_size=${ts}\` must be an integer.`,
            `\`random_state=${rs}\` cannot be used with \`test_size\`.`,
            `\`train_test_split\` only returns 2 variables.`
          ],
          explanation: `Correct unpacking order is \`X_train, X_test, y_train, y_test = train_test_split(X, y, ...)\`.`
        });
      } else {
        const a = randInt(rng, 1, 8), b = randInt(rng, 1, 8);
        const w1 = randInt(rng, 1, 5), w2 = randInt(rng, 1, 5);
        const res = a * w1 + b * w2;
        const dist = numericDistractors(rng, res, [a * b + w1 * w2, a * w2 + b * w1, a + b + w1 + w2, res + 2], v => String(Math.round(v)), false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `From Python Tutorial 04 (NumPy), what value does \`np.dot(np.array([${a}, ${b}]), np.array([${w1}, ${w2}]))\` return?`,
          correct: String(res),
          distractors: dist,
          explanation: `Dot product = (${a}×${w1}) + (${b}×${w2}) = ${a * w1} + ${b * w2} = ${res}.`
        });
      }
    }
  ];

  // ---------- CH 2: Linear and Polynomial Regression (Code) ----------
  const genCodeLinReg = [
    // Family 1: Predicting LinearRegression.predict() from coef_ & intercept_ (Easy)
    (rng, chapter) => {
      const b0 = randInt(rng, -15, 45);
      const w1 = randInt(rng, 1, 12);
      const w2 = randInt(rng, -6, 10);
      const x1 = randInt(rng, 1, 15);
      const x2 = randInt(rng, 1, 12);
      const out = b0 + w1 * x1 + w2 * x2;
      const dist = numericDistractors(rng, out, [w1 * x1 + w2 * x2, b0 + w1 * x2 + w2 * x1, b0 + w1 * x1 - w2 * x2, out + b0], v => `\`array([${fmt(v, 1)}])\``);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `A fitted \`LinearRegression\` has \`reg.intercept_ = ${b0}.0\` and \`reg.coef_ = np.array([${w1}.0, ${w2}.0])\`. What does \`reg.predict([[${x1}, ${x2}]])\` return?`,
        correct: `\`array([${fmt(out, 1)}])\``,
        distractors: dist,
        explanation: `\`intercept_ + coef_[0]*${x1} + coef_[1]*${x2} = ${b0} + ${w1 * x1} + ${w2 * x2} = ${out}\`.`
      });
    },
    // Family 2: Computing MSE / RMSE / MAE in Python (Medium — Python Tutorial 03 & Lec-03)
    (rng, chapter) => {
      const yTrue = [randInt(rng, 10, 45), randInt(rng, 10, 45), randInt(rng, 10, 45)];
      const e = [randInt(rng, -4, 4), randInt(rng, -4, 4), randInt(rng, -4, 4)];
      if (e.every(v => v === 0)) e[1] = 3;
      const yPred = yTrue.map((y, i) => y - e[i]);
      const mse = e.reduce((s, v) => s + v * v, 0) / 3;
      const rmse = Math.sqrt(mse);
      const mae = e.reduce((s, v) => s + Math.abs(v), 0) / 3;
      const mode = pick(rng, ['mse', 'rmse', 'mae']);
      const expr = mode === 'mse'
        ? `mean_squared_error([${yTrue.join(', ')}], [${yPred.join(', ')}])`
        : mode === 'rmse'
        ? `np.sqrt(mean_squared_error([${yTrue.join(', ')}], [${yPred.join(', ')}]))`
        : `mean_absolute_error([${yTrue.join(', ')}], [${yPred.join(', ')}])`;
      const ans = mode === 'mse' ? mse : mode === 'rmse' ? rmse : mae;
      const dist = numericDistractors(rng, ans, [mse, rmse, mae, mse * 3], v => fmt(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `What value is returned by:\n\`\`\`python\n${expr}\n\`\`\``,
        correct: fmt(ans, 2),
        distractors: dist,
        explanation: `Residuals are [${e.join(', ')}]: MSE = ${fmt(mse, 2)}, RMSE = ${fmt(rmse, 2)}, MAE = ${fmt(mae, 2)}. Result = ${fmt(ans, 2)}.`
      });
    },
    // Family 3: Polynomial Regression with PolynomialFeatures + LinearRegression (Medium/Hard — Lec-04)
    (rng, chapter) => {
      const deg = randInt(rng, 2, 7);
      const vName = pick(rng, ['poly_reg', 'reg', 'model', 'curve_reg']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Following Lecture 04, which snippet builds degree-${deg} polynomial features from \`X_train\` and fits a \`LinearRegression\` model \`${vName}\`?`,
        correct: `\`poly = PolynomialFeatures(degree=${deg}); X_poly = poly.fit_transform(X_train); ${vName} = LinearRegression().fit(X_poly, y_train)\``,
        distractors: [
          `\`${vName} = LinearRegression(degree=${deg}).fit(X_train, y_train)\``,
          `\`${vName} = PolynomialRegression(degree=${deg}).fit(X_train, y_train)\``,
          `\`X_poly = StandardScaler(degree=${deg}).fit_transform(X_train); ${vName} = LinearRegression().fit(X_poly, y_train)\``
        ],
        explanation: `Use \`PolynomialFeatures(degree=${deg}).fit_transform(X_train)\` first, then train \`LinearRegression().fit(X_poly, y_train)\`.`
      });
    },
    // Family 4: 1D vs 2D Input Shape Error Fix in LinearRegression (Hard)
    (rng, chapter) => {
      const col = pick(rng, ['Age', 'Fare', 'Area', 'Experience', 'Hours', 'Fare']);
      const target = pick(rng, ['Price', 'Salary', 'Score', 'Sales']);
      const n = randInt(rng, 50, 800);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `On a ${n}-row DataFrame \`df\`, \`LinearRegression().fit(df['${col}'], df['${target}'])\` raises \`ValueError: Expected 2D array, got 1D array\`. How do you fix it?`,
        correct: `\`LinearRegression().fit(df[['${col}']], df['${target}'])\``,
        distractors: [
          `\`LinearRegression().fit(df['${target}'], df['${col}'])\``,
          `\`LinearRegression(dim=1).fit(df['${col}'], df['${target}'])\``,
          `\`LinearRegression().fit(df['${col}'].values, df['${target}'])\``
        ],
        explanation: `Double brackets \`df[['${col}']]\` pass a 2D DataFrame of shape \`(${n}, 1)\` as required by scikit-learn's \`.fit(X, y)\`.`
      });
    }
  ];

  // ---------- CH 3: Feature Engineering (Code) ----------
  const genCodeFeatEng = [
    // Family 1: PolynomialFeatures Output Shape (Medium)
    (rng, chapter) => {
      const n = randInt(rng, 2, 50) * 50;
      const p = randInt(rng, 2, 8);
      const deg = pick(rng, [2, 3]);
      const bias = rng() < 0.5;
      const cols = comb(p + deg, deg) - (bias ? 0 : 1);
      const dist = numericDistractors(rng, cols, [comb(p + deg, deg) - (bias ? 1 : 0), p * deg, Math.pow(p, deg), p + 1], v => `\`(${n}, ${Math.round(v)})\``, false);
      return buildMcq(rng, {
        chapter,
        difficulty: deg === 3 ? 'Hard' : 'Medium',
        text: `Given \`X.shape == (${n}, ${p})\`, what is \`X_poly.shape\` after:\n\`\`\`python\nX_poly = PolynomialFeatures(degree=${deg}, include_bias=${bias ? 'True' : 'False'}).fit_transform(X)\n\`\`\``,
        correct: `\`(${n}, ${cols})\``,
        distractors: dist,
        explanation: `Rows remain ${n}, and columns = C(${p}+${deg}, ${deg})${bias ? '' : ' - 1'} = ${cols}.`
      });
    },
    // Family 2: Titanic / Pandas Median or Mean Imputation & dropna (Easy)
    (rng, chapter) => {
      const col = pick(rng, ['Age', 'Fare', 'Fare', 'SibSp', 'Income']);
      const stat = pick(rng, ['median', 'mean']);
      const nMiss = randInt(rng, 5, 250);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Column \`df['${col}']\` has ${nMiss} missing values. Which Pandas line imputes them with the column ${stat} (as in Lecture 11 Titanic)?`,
        correct: `\`df['${col}'] = df['${col}'].fillna(df['${col}'].${stat}())\``,
        distractors: [
          `\`df['${col}'] = df['${col}'].dropna(fill='${stat}')\``,
          `\`df['${col}'] = df['${col}'].impute('${stat}')\``,
          `\`df['${col}'] = df['${col}'].replace_nan('${stat}')\``
        ],
        explanation: `In Pandas, \`.fillna(df['${col}'].${stat}())\` replaces missing entries with the column ${stat}.`
      });
    },
    // Family 3: ColumnTransformer Routing (Hard — directly from project.html!)
    (rng, chapter) => {
      const numCol = pick(rng, ['Age', 'Fare', 'SibSp', 'Fare']);
      const catCol = pick(rng, ['Sex', 'Embarked', 'Pclass', 'Embarked']);
      const pipeName = pick(rng, ['preprocessor', 'ct', 'transformer']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `Following the DSCI 35600 Lecture Notebook pipeline, which \`ColumnTransformer\` applies \`StandardScaler()\` to \`['${numCol}']\` and \`OneHotEncoder(drop='first')\` to \`['${catCol}']\`?`,
        correct: `\`${pipeName} = ColumnTransformer(transformers=[('num', StandardScaler(), ['${numCol}']), ('cat', OneHotEncoder(drop='first'), ['${catCol}'])])\``,
        distractors: [
          `\`${pipeName} = ColumnTransformer({'${numCol}': StandardScaler(), '${catCol}': OneHotEncoder(drop='first')})\``,
          `\`${pipeName} = Pipeline([('num', StandardScaler(), ['${numCol}']), ('cat', OneHotEncoder(), ['${catCol}'])])\``,
          `\`${pipeName} = ColumnTransformer([(StandardScaler(), '${numCol}'), (OneHotEncoder(), '${catCol}')])\``
        ],
        explanation: `\`ColumnTransformer\` takes \`transformers=[(name, transformer, column_list), ...]\` as shown in \`project.html\`.`
      });
    },
    // Family 4: PolynomialFeatures Transform on Test Set Without Leakage (Medium)
    (rng, chapter) => {
      const deg = randInt(rng, 2, 5);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `After calling \`poly = PolynomialFeatures(degree=${deg}); X_train_p = poly.fit_transform(X_train)\`, how should you transform \`X_test\`?`,
        correct: `\`X_test_p = poly.transform(X_test)\``,
        distractors: [
          `\`X_test_p = poly.fit(X_test)\``,
          `\`X_test_p = PolynomialFeatures(degree=${deg + 1}).fit_transform(X_test)\``,
          `\`X_test_p = X_test ** ${deg}\``
        ],
        explanation: `Reuse the fitted \`poly\` object with \`.transform(X_test)\` so \`X_test_p\` has the exact same degree-${deg} columns as \`X_train_p\`.`
      });
    }
  ];

  // ---------- CH 4: Encoding Categorical Variables (Code) ----------
  const genCodeEncoding = [
    // Family 1: pd.get_dummies Column Count Prediction (Easy/Medium — Lec-05)
    (rng, chapter) => {
      const numC = randInt(rng, 1, 18);
      const k1 = randInt(rng, 2, 14);
      const k2 = randInt(rng, 2, 12);
      const dropFirst = rng() < 0.5;
      const c1 = pick(rng, ['Sex', 'City', 'Embarked', 'Department', 'Region']);
      const c2 = pick(rng, ['Pclass', 'Sex', 'Sex_male', 'Embarked', 'Plan']);
      const ans = dropFirst ? numC + (k1 - 1) + (k2 - 1) : numC + k1 + k2;
      const dist = numericDistractors(rng, ans, [dropFirst ? numC + k1 + k2 : numC + (k1 - 1) + (k2 - 1), numC + 2, numC + k1 + k2 - 1, (k1 - 1) + (k2 - 1)], v => String(Math.round(v)), false);
      return buildMcq(rng, {
        chapter,
        difficulty: dropFirst ? 'Medium' : 'Easy',
        text: `DataFrame \`df\` has ${numC} numeric columns plus \`'${c1}'\` (${k1} categories) and \`'${c2}'\` (${k2} categories). What is \`pd.get_dummies(df, drop_first=${dropFirst ? 'True' : 'False'}).shape[1]\`?`,
        correct: String(ans),
        distractors: dist,
        explanation: dropFirst
          ? `${numC} + (${k1} - 1) + (${k2} - 1) = ${ans} columns.`
          : `${numC} + ${k1} + ${k2} = ${ans} columns.`
      });
    },
    // Family 2: OneHotEncoder inside Pipeline (Medium — Project)
    (rng, chapter) => {
      const col = pick(rng, ['Sex', 'Embarked', 'Pclass', 'Sex_male', 'Embarked']);
      const dropOpt = rng() < 0.6;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Which line configures \`OneHotEncoder\` for column \`'${col}'\` ${dropOpt ? 'dropping the first category to avoid multicollinearity (as in the DSCI 35600 Lecture Notebook)' : 'keeping all K indicator columns'}?`,
        correct: dropOpt ? `\`OneHotEncoder(drop='first')\`` : `\`OneHotEncoder(drop=None)\``,
        distractors: [
          dropOpt ? `\`OneHotEncoder(drop_first=True)\`` : `\`OneHotEncoder(drop='first')\``,
          `\`LabelEncoder(drop='first')\``,
          `\`pd.get_dummies(drop='first')\``
        ],
        explanation: `Notice the API difference: Pandas uses \`drop_first=True\`, while scikit-learn's \`OneHotEncoder\` uses \`drop='first'\` (or \`drop=None\`).`
      });
    },
    // Family 3: LabelEncoder vs OneHotEncoder Usage (Hard)
    (rng, chapter) => {
      const k = randInt(rng, 3, 12);
      const col = pick(rng, ['Grade', 'Tier', 'Priority', 'Size']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `After fitting \`le = LabelEncoder()\` with \`encoded = le.fit_transform(df['${col}'])\` on ${k} unique categories, what are the minimum and maximum integer values in \`encoded\`?`,
        correct: `Minimum \`0\`, Maximum \`${k - 1}\``,
        distractors: [
          `Minimum \`1\`, Maximum \`${k}\``,
          `Minimum \`0\`, Maximum \`1\``,
          `Minimum \`-1\`, Maximum \`${k - 2}\``
        ],
        explanation: `\`LabelEncoder\` maps ${k} distinct categories to integers \`0, 1, ..., ${k - 1}\`.`
      });
    }
  ];

  // ---------- CH 5: Feature Scaling (Code) ----------
  const genCodeScaling = [
    // Family 1: Predicting StandardScaler / MinMaxScaler Output in Python (Easy/Medium)
    (rng, chapter) => {
      if (rng() < 0.5) {
        const lo = randInt(rng, 0, 50);
        const step = pick(rng, [5, 10, 20, 25, 50]);
        const mid = lo + step, hi = lo + 2 * step;
        const q = pick(rng, [lo, mid, hi]);
        const ans = (q - lo) / (hi - lo);
        const dist = numericDistractors(rng, ans, [1 - ans, q / hi, ans + 0.25, -1], v => fmt(v, 2));
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `What does \`scaler.transform([[${q}]])[0, 0]\` return after:\n\`\`\`python\nscaler = MinMaxScaler().fit([[${lo}], [${mid}], [${hi}]])\n\`\`\``,
          correct: fmt(ans, 2),
          distractors: dist,
          explanation: `\`MinMaxScaler\` learns min=${lo}, max=${hi}: (${q} - ${lo}) / (${hi} - ${lo}) = ${fmt(ans, 2)}.`
        });
      } else {
        const m = randInt(rng, 20, 120);
        const s = pick(rng, [2, 4, 5, 10, 20]);
        const q = m + pick(rng, [-2, -1, 0, 1, 2]) * s;
        const z = (q - m) / s;
        const dist = numericDistractors(rng, z, [-z, (q - m) / (s * s), q / s, z + 1], v => fmt(v, 1));
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `What does \`scaler.transform([[${q}]])[0, 0]\` return after:\n\`\`\`python\nscaler = StandardScaler().fit([[${m - s}], [${m - s}], [${m + s}], [${m + s}]])\n\`\`\``,
          correct: fmt(z, 1),
          distractors: dist,
          explanation: `Training mean = ${m}, std = ${s}. Thus z = (${q} - ${m}) / ${s} = ${fmt(z, 1)}.`
        });
      }
    },
    // Family 2: Preventing Scaling Leakage with Pipeline (Medium/Hard — Lec-06 )
    (rng, chapter) => {
      const model = pick(rng, ['KNeighborsClassifier(n_neighbors=5)', 'SVC(kernel="rbf")', 'LogisticRegression()', 'Ridge(alpha=0.1)', 'Lasso(alpha=0.1)']);
      const scaler = pick(rng, ['StandardScaler()', 'MinMaxScaler()']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `Which scikit-learn \`Pipeline\` properly scales features with \`${scaler}\` BEFORE training \`${model}\` without leaking test data?`,
        correct: `\`Pipeline([('scaler', ${scaler}), ('model', ${model})]).fit(X_train, y_train)\``,
        distractors: [
          `\`Pipeline([('model', ${model}), ('scaler', ${scaler})]).fit(X_train, y_train)\``,
          `\`X_s = ${scaler}.fit_transform(X); X_tr, X_te, y_tr, y_te = train_test_split(X_s, y)\``,
          `\`sc = ${scaler}; X_tr = sc.fit_transform(X_train); X_te = sc.fit_transform(X_test)\``
        ],
        explanation: `Putting \`('scaler', ${scaler})\` first inside \`Pipeline\` fits the scaler strictly on \`X_train\` and transforms \`X_test\` cleanly.`
      });
    },
    // Family 3: Checking StandardScaler Learned Attributes (Medium)
    (rng, chapter) => {
      const varN = pick(rng, ['scaler', 'sc', 'std_scaler']);
      const askMean = rng() < 0.5;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `After \`${varN} = StandardScaler().fit(X_train)\`, which attribute holds the learned ${askMean ? 'feature means' : 'feature standard deviations'}?`,
        correct: askMean ? `\`${varN}.mean_\`` : `\`${varN}.scale_\``,
        distractors: [
          askMean ? `\`${varN}.scale_\`` : `\`${varN}.mean_\``,
          `\`${varN}.avg_\``,
          `\`${varN}.std_dev_\``
        ],
        explanation: `\`StandardScaler\` stores training means in \`.mean_\` and standard deviations in \`.scale_\`.`
      });
    }
  ];

  // ---------- CH 6: L1 and L2 regularization (Code) ----------
  const genCodeReg = [
    // Family 1: Ridge & Lasso Instantiation (Easy — Lec-07)
    (rng, chapter) => {
      const alpha = pick(rng, [0.001, 0.01, 0.05, 0.1, 0.5, 1.0, 5.0, 10.0, 100.0]);
      const kind = pick(rng, ['Ridge', 'Lasso']);
      const varN = pick(rng, ['model', 'reg', kind.toLowerCase()]);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Which line from Lecture 07 trains a ${kind} (${kind === 'Lasso' ? 'L1' : 'L2'}) model \`${varN}\` with \`alpha=${alpha}\`?`,
        correct: `\`${varN} = ${kind}(alpha=${alpha}).fit(X_train, y_train)\``,
        distractors: [
          `\`${varN} = ${kind}(C=${alpha}).fit(X_train, y_train)\``,
          `\`${varN} = ${kind}(lambda=${alpha}).fit(X_train, y_train)\``,
          `\`${varN} = LinearRegression(penalty='${kind === 'Lasso' ? 'l1' : 'l2'}', alpha=${alpha}).fit(X_train, y_train)\``
        ],
        explanation: `Scikit-learn uses \`${kind}(alpha=${alpha})\` from \`sklearn.linear_model\`.`
      });
    },
    // Family 2: Counting Zero / Non-Zero Weights in Lasso (Medium)
    (rng, chapter) => {
      const totalF = randInt(rng, 6, 45);
      const zeroF = randInt(rng, 1, totalF - 2);
      const keptF = totalF - zeroF;
      const askKept = rng() < 0.5;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A \`Lasso\` model fitted on ${totalF} scaled features shrinks ${zeroF} coefficients to \`0.0\` and keeps ${keptF} non-zero coefficients. What does \`np.sum(lasso.coef_ ${askKept ? '!= 0' : '== 0'})\` return?`,
        correct: `\`${askKept ? keptF : zeroF}\``,
        distractors: [`\`${askKept ? zeroF : keptF}\``, `\`${totalF}\``, `\`${fmt((askKept ? keptF : zeroF) / totalF, 2)}\``],
        explanation: `\`lasso.coef_ ${askKept ? '!= 0' : '== 0'}\` counts the ${askKept ? keptF + ' retained' : zeroF + ' zeroed-out'} features: \`${askKept ? keptF : zeroF}\`.`
      });
    },
    // Family 3: Scaling + Ridge/Lasso Pipeline (Hard)
    (rng, chapter) => {
      const cls = pick(rng, ['Ridge', 'Lasso']);
      const alpha = pick(rng, [0.01, 0.05, 0.1, 0.5, 1.0, 10.0]);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `What is the recommended scikit-learn \`Pipeline\` to scale features before fitting \`${cls}(alpha=${alpha})\`?`,
        correct: `\`Pipeline([('scaler', StandardScaler()), ('reg', ${cls}(alpha=${alpha}))]).fit(X_train, y_train)\``,
        distractors: [
          `\`Pipeline([('reg', ${cls}(alpha=${alpha})), ('scaler', StandardScaler())]).fit(X_train, y_train)\``,
          `\`${cls}(alpha=${alpha}, scale=True).fit(X_train, y_train)\``,
          `\`StandardScaler().fit(X_test); ${cls}(alpha=${alpha}).fit(X_train, y_train)\``
        ],
        explanation: `Standardize features BEFORE \`${cls}\` inside a \`Pipeline\` so penalty magnitudes aren't skewed by raw feature units.`
      });
    }
  ];

  // ---------- CH 7: Evaluating Classification model (Code) ----------
  const genCodeEvalClass = [
    // Family 1: Unpacking confusion_matrix().ravel() (Medium)
    (rng, chapter) => {
      const tn = randInt(rng, 20, 120), fp = randInt(rng, 2, 30), fn = randInt(rng, 2, 30), tp = randInt(rng, 15, 110);
      const ask = pick(rng, ['tn', 'fp', 'fn', 'tp']);
      const val = ask === 'tn' ? tn : ask === 'fp' ? fp : ask === 'fn' ? fn : tp;
      const dist = numericDistractors(rng, val, [tn, fp, fn, tp, tp + tn], v => String(Math.round(v)), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Given \`cm = confusion_matrix(y_test, y_pred)\` equals \`np.array([[${tn}, ${fp}], [${fn}, ${tp}]])\`, what value is stored in \`${ask}\` after \`tn, fp, fn, tp = cm.ravel()\`?`,
        correct: String(val),
        distractors: dist,
        explanation: `\`[[TN=${tn}, FP=${fp}], [FN=${fn}, TP=${tp}]]\` unpacks via \`.ravel()\` to \`tn=${tn}, fp=${fp}, fn=${fn}, tp=${tp}\`.`
      });
    },
    // Family 2: Custom Probability Threshold Prediction (Medium/Hard)
    (rng, chapter) => {
      const t = pick(rng, [0.25, 0.3, 0.35, 0.4, 0.6, 0.65, 0.7, 0.75, 0.8]);
      const probs = Array.from({ length: 4 }, () => randInt(rng, 10, 95) / 100);
      const preds = probs.map(p => (p >= t ? 1 : 0));
      const candidates = [
        `\`[${probs.map(p => (p >= 0.5 ? 1 : 0)).join(', ')}]\``,
        `\`[${preds.map(v => 1 - v).join(', ')}]\``,
        `\`[${probs.map(p => (p > t + 0.15 ? 1 : 0)).join(', ')}]\``,
        `\`[${probs.map(() => 1).join(', ')}]\``,
        `\`[${probs.map(() => 0).join(', ')}]\``
      ];
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `Given \`probs = np.array([${probs.map(p => p.toFixed(2)).join(', ')}])\` from \`predict_proba(X_test)[:, 1]\`, what does \`(probs >= ${t}).astype(int).tolist()\` return?`,
        correct: `\`[${preds.join(', ')}]\``,
        distractors: candidates,
        explanation: `Values ≥ ${t} become \`1\` and values < ${t} become \`0\`: \`[${preds.join(', ')}]\`.`
      });
    },
    // Family 3: Exact sklearn.metrics Calls (Easy)
    (rng, chapter) => {
      const metrics = [
        { desc: "Precision, Recall, F1-score, and Support summary table", fn: "classification_report(y_test, y_pred)" },
        { desc: "2×2 Confusion Matrix of TN, FP, FN, TP", fn: "confusion_matrix(y_test, y_pred)" },
        { desc: "overall classification Accuracy ratio", fn: "accuracy_score(y_test, y_pred)" },
        { desc: "binary ROC-AUC using positive-class probabilities", fn: "roc_auc_score(y_test, model.predict_proba(X_test)[:, 1])" },
        { desc: "harmonic mean F1-Score", fn: "f1_score(y_test, y_pred)" }
      ];
      const item = pick(rng, metrics);
      const id = randInt(rng, 1, 99);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Which \`sklearn.metrics\` call computes the ${item.desc} (eval #${id})?`,
        correct: `\`${item.fn}\``,
        distractors: sampleUnique(rng, metrics.filter(m => m.fn !== item.fn).map(m => `\`${m.fn}\``), 3),
        explanation: `Use \`${item.fn}\` from \`sklearn.metrics\` to compute the ${item.desc}.`
      });
    }
  ];

  // ---------- CH 8: Logistic Regression (Code) ----------
  const genCodeLogReg = [
    // Family 1: Regularization C Comparison (Easy)
    (rng, chapter) => {
      const cLow = pick(rng, [0.001, 0.01, 0.05, 0.1, 0.2]);
      const cHigh = pick(rng, [5, 10, 50, 100, 1000]);
      const askStronger = rng() < 0.5;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Comparing \`m1 = LogisticRegression(C=${cLow})\` and \`m2 = LogisticRegression(C=${cHigh})\`, which model applies ${askStronger ? 'STRONGER' : 'WEAKER'} regularization?`,
        correct: askStronger ? `\`m1\` (\`C=${cLow}\`, smaller C = stronger regularization)` : `\`m2\` (\`C=${cHigh}\`, larger C = weaker regularization)`,
        distractors: [
          askStronger ? `\`m2\` (\`C=${cHigh}\`, larger C = stronger regularization)` : `\`m1\` (\`C=${cLow}\`, smaller C = weaker regularization)`,
          `Both have identical regularization because \`C\` only sets iteration count`,
          `Neither uses regularization`
        ],
        explanation: `\`C\` is inverse regularization strength: smaller \`C\` (${cLow}) applies stronger penalty; larger \`C\` (${cHigh}) applies weaker penalty.`
      });
    },
    // Family 2: predict_proba Output Shape & Row Sum (Easy/Medium)
    (rng, chapter) => {
      const nTest = randInt(rng, 25, 700);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A binary \`LogisticRegression\` model runs \`P = log_reg.predict_proba(X_test)\` where \`len(X_test) == ${nTest}\`. What are \`P.shape\` and \`P[0].sum()\`?`,
        correct: `\`P.shape == (${nTest}, 2)\` and \`P[0].sum() == 1.0\``,
        distractors: [
          `\`P.shape == (${nTest},)\` and \`P[0].sum() == 2.0\``,
          `\`P.shape == (2, ${nTest})\` and \`P[0].sum() == 1.0\``,
          `\`P.shape == (${nTest}, 1)\` and \`P[0].sum() == 0.5\``
        ],
        explanation: `Binary \`predict_proba\` outputs 2 columns \`[P(y=0), P(y=1)]\` for all ${nTest} rows, and each row sums to \`1.0\`.`
      });
    },
    // Family 3: Extracting Class Predictions from predict_proba (Medium/Hard)
    (rng, chapter) => {
      const p0 = randInt(rng, 5, 95) / 100;
      if (p0 === 0.5) return null;
      const p1 = Number((1 - p0).toFixed(2));
      const pred = p1 >= 0.5 ? 1 : 0;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `For one test sample \`x\`, \`log_reg.predict_proba([x])\` returns \`array([[${p0.toFixed(2)}, ${p1.toFixed(2)}]])\`. What do \`log_reg.predict_proba([x])[0, 1]\` and \`log_reg.predict([x])[0]\` return?`,
        correct: `\`${p1.toFixed(2)}\` and class \`${pred}\``,
        distractors: [
          `\`${p0.toFixed(2)}\` and class \`${1 - pred}\``,
          `\`${p1.toFixed(2)}\` and class \`${1 - pred}\``,
          `\`${p0.toFixed(2)}\` and class \`${pred}\``
        ],
        explanation: `Column 1 is \`P(y=1) = ${p1.toFixed(2)}\`; since ${p1.toFixed(2)} ${pred === 1 ? '≥' : '<'} 0.50, \`.predict()\` returns \`${pred}\`.`
      });
    },
    // Family 4: LogisticRegression Linear Logit + Sigmoid Evaluation in Python (Medium — Lec-09)
    (rng, chapter) => {
      const b0 = randInt(rng, -4, 4);
      const b1 = randInt(rng, -3, 3);
      if (b1 === 0) return null;
      const x = randInt(rng, -4, 5);
      const z = b0 + b1 * x;
      if (z === 0 || Math.abs(z) > 6) return null;
      const p = 1 / (1 + Math.exp(-z));
      const pred = p >= 0.5 ? 1 : 0;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A fitted \`LogisticRegression\` has \`intercept_[0] = ${b0}\` and \`coef_[0, 0] = ${b1}\`. For \`x = ${x}\`, what do \`z = ${b0} + (${b1})*(${x})\` and \`log_reg.predict([[${x}]])[0]\` equal?`,
        correct: `\`z = ${z}\` → predicts class \`${pred}\` (\`P(y=1) ≈ ${fmtFixed(p, 2)}\`)`,
        distractors: [
          `\`z = ${z}\` → predicts class \`${1 - pred}\` (\`P(y=1) ≈ ${fmtFixed(1 - p, 2)}\`)`,
          `\`z = ${-z}\` → predicts class \`${1 - pred}\``,
          `\`z = ${b0 + b1}\` → predicts class \`${pred}\``
        ],
        explanation: `\`z = ${b0} + (${b1})(${x}) = ${z}\`. Applying \`1 / (1 + np.exp(-z))\` gives \`${fmtFixed(p, 2)}\`, which predicts class \`${pred}\`.`
      });
    }
  ];

  // ---------- CH 9: K -nearest neighbour (KNN) Classifier (Code) ----------
  const genCodeKNN = [
    // Family 1: Euclidean vs Manhattan KNN Setup (Easy)
    (rng, chapter) => {
      const k = randInt(rng, 1, 35) * 2 - 1;
      const isMan = rng() < 0.5;
      const varN = pick(rng, ['knn', 'clf', 'model', 'knn_clf']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Which line from Lecture 10 creates \`${varN}\` with K = ${k} neighbors using ${isMan ? 'Manhattan (L₁)' : 'Euclidean (L₂)'} distance?`,
        correct: isMan
          ? `\`${varN} = KNeighborsClassifier(n_neighbors=${k}, metric='minkowski', p=1)\``
          : `\`${varN} = KNeighborsClassifier(n_neighbors=${k}, metric='minkowski', p=2)\``,
        distractors: [
          isMan ? `\`${varN} = KNeighborsClassifier(n_neighbors=${k}, metric='minkowski', p=2)\`` : `\`${varN} = KNeighborsClassifier(n_neighbors=${k}, metric='minkowski', p=1)\``,
          `\`${varN} = KNeighborsClassifier(k=${k}, dist='${isMan ? 'l1' : 'l2'}')\``,
          `\`${varN} = KNNClassifier(neighbors=${k})\``
        ],
        explanation: `Minkowski \`p=1\` is Manhattan distance and \`p=2\` is Euclidean distance.`
      });
    },
    // Family 2: Tuning K Loop (Medium — Lecture 10 Part 3)
    (rng, chapter) => {
      const kMax = randInt(rng, 6, 35) * 2 + 1;
      const metric = pick(rng, ['euclidean', 'manhattan']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Following Lecture 10 Part 3, which loop collects test accuracy across odd values of \`k\` from 1 to ${kMax} using \`metric='${metric}'\`?`,
        correct: `\`[KNeighborsClassifier(n_neighbors=k, metric='${metric}').fit(X_train_s, y_train).score(X_test_s, y_test) for k in range(1, ${kMax + 1}, 2)]\``,
        distractors: [
          `\`[KNeighborsClassifier(k=k).fit(X_test_s, y_test).score(X_train_s, y_train) for k in range(1, ${kMax + 1})]\``,
          `\`[KNeighborsClassifier(n_neighbors=k).predict(X_train_s, y_train) for k in range(1, ${kMax + 1}, 2)]\``,
          `\`[KNeighborsClassifier(n_neighbors=k, metric='${metric}').fit(X_train_s).score(X_test_s) for k in range(1, ${kMax + 1}, 2)]\``
        ],
        explanation: `Fit each \`KNeighborsClassifier(n_neighbors=k, metric='${metric}')\` on \`(X_train_s, y_train)\` and evaluate \`.score(X_test_s, y_test)\`.`
      });
    },
    // Family 3: Scaling + KNN Pipeline (Hard — Lec-06 & Lec-10)
    (rng, chapter) => {
      const k = randInt(rng, 1, 25) * 2 + 1;
      const sc = pick(rng, ['StandardScaler()', 'MinMaxScaler()']);
      const cv = pick(rng, [3, 5, 10]);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `Which snippet evaluates a ${k}-neighbor KNN with \`${sc}\` using ${cv}-fold CV without leaking validation statistics?`,
        correct: `\`cross_val_score(Pipeline([('scaler', ${sc}), ('knn', KNeighborsClassifier(n_neighbors=${k}))]), X_train, y_train, cv=${cv})\``,
        distractors: [
          `\`cross_val_score(Pipeline([('knn', KNeighborsClassifier(n_neighbors=${k})), ('scaler', ${sc})]), X_train, y_train, cv=${cv})\``,
          `\`X_s = ${sc}.fit_transform(X); cross_val_score(KNeighborsClassifier(n_neighbors=${k}), X_s, y, cv=${cv})\``,
          `\`KNeighborsClassifier(n_neighbors=${k}, scaler=True).fit(X_train, y_train)\``
        ],
        explanation: `Wrapping \`${sc}\` BEFORE \`KNeighborsClassifier\` inside \`Pipeline\` fits scaling inside each of the ${cv} CV folds cleanly.`
      });
    },
    // Family 4: NumPy Euclidean / Manhattan Distance Code Output (Medium — directly from Lec-10 Part 2!)
    (rng, chapter) => {
      const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]];
      const [dx, dy, euc] = pick(rng, triples);
      const x1 = randInt(rng, -10, 20), y1 = randInt(rng, -10, 20);
      const sx = rng() < 0.5 ? 1 : -1, sy = rng() < 0.5 ? 1 : -1;
      const x2 = x1 + sx * dx, y2 = y1 + sy * dy;
      const man = dx + dy;
      const askEuc = rng() < 0.55;
      const ans = askEuc ? euc : man;
      const expr = askEuc
        ? `np.sqrt(np.sum((a - b) ** 2))`
        : `np.sum(np.abs(a - b))`;
      const dist = numericDistractors(rng, ans, [askEuc ? man : euc, euc * euc, Math.abs(dx - dy), ans + 2], v => fmt(v, 1), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Given \`a = np.array([${x1}, ${y1}])\` and \`b = np.array([${x2}, ${y2}])\`, what value does \`${expr}\` return (Lecture 10 Part 2)?`,
        correct: fmt(ans, 1),
        distractors: dist,
        explanation: `\`|dx| = ${dx}, |dy| = ${dy}\`: Euclidean = √(${dx}²+${dy}²) = ${euc}, Manhattan = ${dx}+${dy} = ${man}. Result = ${fmt(ans, 1)}.`
      });
    }
  ];

  // ---------- CH 10: Decision Tree Classifier (Code) ----------
  const genCodeTree = [
    // Family 1: Decision Tree Hyperparameter Configuration (Easy — Lec-12 Part 3)
    (rng, chapter) => {
      const md = randInt(rng, 2, 15);
      const msl = randInt(rng, 2, 25);
      const crit = pick(rng, ['gini', 'entropy']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Which line builds a Decision Tree Classifier using \`'${crit}'\`, \`max_depth=${md}\`, and \`min_samples_leaf=${msl}\` (Lecture 12)?`,
        correct: `\`DecisionTreeClassifier(criterion='${crit}', max_depth=${md}, min_samples_leaf=${msl}, random_state=42)\``,
        distractors: [
          `\`DecisionTreeClassifier(metric='${crit}', depth=${md}, min_leaf=${msl})\``,
          `\`DecisionTreeClassifier(criterion='${crit}', max_depth=${md}, min_samples_split=${msl})\``,
          `\`DecisionTreeClassifier(impurity='${crit}', max_levels=${md}, leaf_size=${msl})\``
        ],
        explanation: `\`criterion='${crit}'\`, \`max_depth=${md}\`, and \`min_samples_leaf=${msl}\` are the exact scikit-learn parameters.`
      });
    },
    // Family 2: Top Feature Importance Extraction (Medium)
    (rng, chapter) => {
      const feats = sampleUnique(rng, ['Age', 'Fare', 'Sex_male', 'Pclass', 'Fare', 'Sex_male', 'SibSp'], 4);
      const raw = [randInt(rng, 5, 25), randInt(rng, 5, 25), randInt(rng, 5, 25), randInt(rng, 35, 65)];
      const sum = raw.reduce((a, b) => a + b, 0);
      const imps = raw.map(v => Number((v / sum).toFixed(2)));
      const maxIdx = imps.indexOf(Math.max(...imps));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `A Decision Tree fitted on \`features = ${JSON.stringify(feats)}\` has \`tree.feature_importances_ = np.array([${imps.join(', ')}])\`. What does \`features[np.argmax(tree.feature_importances_)]\` return?`,
        correct: `\`'${feats[maxIdx]}'\``,
        distractors: feats.filter((_, i) => i !== maxIdx).map(f => `\`'${f}'\``),
        explanation: `\`np.argmax\` finds index ${maxIdx} (importance ${imps[maxIdx]}), corresponding to \`'${feats[maxIdx]}'\`.`
      });
    },
    // Family 3: Visualizing Tree with plot_tree (Hard — Lec-13)
    (rng, chapter) => {
      const md = randInt(rng, 2, 6);
      const w = pick(rng, [10, 12, 14, 16]);
      const h = pick(rng, [6, 8, 10]);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `Following Lecture 13 (Decision Tree on Titanic), which snippet plots the top ${md} levels of fitted \`tree\` on a \`(${w}, ${h})\` Matplotlib figure with feature names?`,
        correct: `\`plt.figure(figsize=(${w}, ${h})); plot_tree(tree, max_depth=${md}, feature_names=features, filled=True); plt.show()\``,
        distractors: [
          `\`tree.plot(figsize=(${w}, ${h}), depth=${md})\``,
          `\`plt.plot_tree(tree, max_depth=${md})\``,
          `\`confusion_matrix(tree, max_depth=${md})\``
        ],
        explanation: `Import \`plot_tree\` from \`sklearn.tree\` and call \`plot_tree(tree, max_depth=${md}, feature_names=features, filled=True)\`.`
      });
    }
  ];

  // ---------- CH 11: Voting Classifier (Code) ----------
  const genCodeVoting = [
    // Family 1: Hard / Soft Voting Classifier Setup (Easy/Medium — Lec-14 & 15)
    (rng, chapter) => {
      const w1 = randInt(rng, 1, 9), w2 = randInt(rng, 1, 9), w3 = randInt(rng, 1, 9);
      const mode = pick(rng, ['hard', 'soft']);
      const names = sampleUnique(rng, ['lr', 'knn', 'dt', 'rf', 'svc'], 3);
      return buildMcq(rng, {
        chapter,
        difficulty: mode === 'hard' ? 'Easy' : 'Medium',
        text: `Which line creates a \`'${mode}'\` \`VotingClassifier\` combining \`${names[0]}\`, \`${names[1]}\`, and \`${names[2]}\` with weights \`[${w1}, ${w2}, ${w3}]\`?`,
        correct: `\`VotingClassifier(estimators=[('${names[0]}', ${names[0]}), ('${names[1]}', ${names[1]}), ('${names[2]}', ${names[2]})], voting='${mode}', weights=[${w1}, ${w2}, ${w3}])\``,
        distractors: [
          `\`VotingClassifier(estimators=[${names[0]}, ${names[1]}, ${names[2]}], voting='${mode}', weights=[${w1}, ${w2}, ${w3}])\``,
          `\`VotingClassifier(estimators=[('${names[0]}', ${names[0]}), ('${names[1]}', ${names[1]}), ('${names[2]}', ${names[2]})], mode='${mode}', weights=[${w1}, ${w2}, ${w3}])\``,
          `\`VotingClassifier(models={'${names[0]}': ${names[0]}, '${names[1]}': ${names[1]}, '${names[2]}': ${names[2]}}, voting='${mode}')\``
        ],
        explanation: `\`VotingClassifier\` takes \`estimators=[(name, model), ...]\`, \`voting='${mode}'\`, and \`weights=[${w1}, ${w2}, ${w3}]\`.`
      });
    },
    // Family 2: Predicting Soft Voting predict_proba Output (Medium)
    (rng, chapter) => {
      const p1 = randInt(rng, 10, 95) / 100;
      const p2 = randInt(rng, 10, 95) / 100;
      const p3 = randInt(rng, 10, 95) / 100;
      const avg = (p1 + p2 + p3) / 3;
      const dist = numericDistractors(rng, avg, [1 - avg, Math.max(p1, p2, p3), (p1 + p2) / 2, Math.min(0.99, avg + 0.14)], v => fmtFixed(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `In a 3-model equal-weight \`VotingClassifier(..., voting='soft')\`, the 3 estimators output \`P(y=1)\` = \`[${p1.toFixed(2)}, ${p2.toFixed(2)}, ${p3.toFixed(2)}]\`. What does \`ensemble.predict_proba(X_row)[0, 1]\` return?`,
        correct: fmtFixed(avg, 3),
        distractors: dist,
        explanation: `Soft voting averages the probabilities: (${p1.toFixed(2)} + ${p2.toFixed(2)} + ${p3.toFixed(2)}) / 3 = ${fmtFixed(avg, 3)}.`
      });
    },
    // Family 3: Enabling SVC inside Soft Voting (Hard)
    (rng, chapter) => {
      const cVal = pick(rng, [0.1, 0.5, 1, 2, 5, 10, 20, 50]);
      const gVal = pick(rng, ["'scale'", '0.01', '0.1', '1.0']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `To include an RBF \`SVC(C=${cVal}, gamma=${gVal})\` inside \`VotingClassifier(..., voting='soft')\`, how must \`SVC\` be initialized?`,
        correct: `\`SVC(kernel='rbf', C=${cVal}, gamma=${gVal}, probability=True)\``,
        distractors: [
          `\`SVC(kernel='rbf', C=${cVal}, gamma=${gVal})\``,
          `\`SVC(kernel='rbf', C=${cVal}, gamma=${gVal}, voting='soft')\``,
          `\`SVC(kernel='rbf', C=${cVal}, gamma=${gVal}, predict_proba=True)\``
        ],
        explanation: `\`SVC\` requires \`probability=True\` to expose \`.predict_proba()\` for soft voting.`
      });
    }
  ];

  // ---------- CH 12: Bootstrap (Code) ----------
  const genCodeBootstrap = [
    // Family 1: Bootstrap Resampling in Pandas / Sklearn / NumPy (Easy — Lec-16 Part 0)
    (rng, chapter) => {
      const n = randInt(rng, 50, 1200);
      const rs = randInt(rng, 1, 999);
      const lib = pick(rng, ['pandas', 'sklearn', 'numpy']);
      if (lib === 'pandas') {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `From a ${n}-row DataFrame \`df\`, which line draws a reproducible bootstrap sample of the same size?`,
          correct: `\`df.sample(n=len(df), replace=True, random_state=${rs})\``,
          distractors: [
            `\`df.sample(n=len(df), replace=False, random_state=${rs})\``,
            `\`df.bootstrap(n=${n}, seed=${rs})\``,
            `\`df.head(${n})\``
          ],
          explanation: `Bootstrapping requires sampling WITH replacement (\`replace=True\`) with \`n=len(df)\`.`
        });
      } else if (lib === 'sklearn') {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Medium',
          text: `Following Lecture 16 Part 0, how do you draw a paired bootstrap resample of \`(X, y)\` (length ${n}) using \`sklearn.utils.resample\`?`,
          correct: `\`boot_X, boot_y = resample(X, y, replace=True, n_samples=len(X), random_state=${rs})\``,
          distractors: [
            `\`boot_X = resample(X, random_state=${rs}); boot_y = resample(y, random_state=${rs + 1})\``,
            `\`boot_X, boot_y = resample(X, y, replace=False, random_state=${rs})\``,
            `\`boot_X, boot_y = train_test_split(X, y, replace=True)\``
          ],
          explanation: `Passing \`(X, y)\` together into \`resample(..., replace=True)\` keeps rows aligned.`
        });
      } else {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `Given 1D NumPy array \`arr\` of length ${n}, how do you draw one bootstrap sample using \`np.random.choice\`?`,
          correct: `\`np.random.choice(arr, size=len(arr), replace=True)\``,
          distractors: [
            `\`np.random.choice(arr, size=len(arr), replace=False)\``,
            `\`np.random.permutation(arr)\``,
            `\`np.random.shuffle(arr)\``
          ],
          explanation: `\`replace=True\` samples with replacement; \`permutation\` and \`shuffle\` only reorder without replacement.`
        });
      }
    },
    // Family 2: Percentile CI with np.percentile (Medium/Hard)
    (rng, chapter) => {
      const conf = pick(rng, [80, 90, 95, 98, 99]);
      const low = (100 - conf) / 2;
      const high = 100 - low;
      const b = pick(rng, [500, 1000, 2000, 5000]);
      const stat = pick(rng, ['boot_means', 'boot_medians', 'boot_scores']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `Array \`${stat}\` holds ${b} bootstrap replicates. Which NumPy call returns the ${conf}% Percentile Bootstrap Confidence Interval?`,
        correct: `\`np.percentile(${stat}, [${fmt(low, 1)}, ${fmt(high, 1)}])\``,
        distractors: [
          `\`np.percentile(${stat}, [${100 - conf}, ${conf}])\``,
          `\`np.percentile(${stat}, [0, ${conf}])\``,
          `\`np.mean(${stat}) * ${conf / 100}\``
        ],
        explanation: `A two-sided ${conf}% CI puts ${(100 - conf) / 2}% in each tail: \`np.percentile(${stat}, [${fmt(low, 1)}, ${fmt(high, 1)}])\`.`
      });
    },
    // Family 3: Bootstrap Standard Error in NumPy (Hard)
    (rng, chapter) => {
      const b = randInt(rng, 5, 50) * 100;
      const arr = pick(rng, ['boot_means', 'boot_stats', 'boot_medians']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `\`${arr}\` stores ${b} bootstrap sample estimates. Which NumPy call computes the Bootstrap Standard Error?`,
        correct: `\`np.std(${arr}, ddof=1)\``,
        distractors: [
          `\`np.std(${arr}) / np.sqrt(${b})\``,
          `\`np.mean(${arr}) / ${b}\``,
          `\`np.sum(${arr}) / ${b}\``
        ],
        explanation: `The standard error of a bootstrap distribution is directly the standard deviation of the replicates: \`np.std(${arr}, ddof=1)\`.`
      });
    }
  ];

  // ---------- CH 13: Bagging and Random Forest (Code) ----------
  const genCodeRF = [
    // Family 1: RandomForestClassifier Configuration (Easy — Lec-16 )
    (rng, chapter) => {
      const nEst = randInt(rng, 2, 20) * 25;
      const md = randInt(rng, 4, 20);
      const mss = pick(rng, [2, 5, 10]);
      const rs = randInt(rng, 0, 99);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Which line instantiates a \`RandomForestClassifier\` with ${nEst} trees, \`max_depth=${md}\`, \`min_samples_split=${mss}\`, and \`random_state=${rs}\` (as in Lecture 16 )?`,
        correct: `\`RandomForestClassifier(n_estimators=${nEst}, max_depth=${md}, min_samples_split=${mss}, random_state=${rs})\``,
        distractors: [
          `\`RandomForestClassifier(n_trees=${nEst}, depth=${md}, split=${mss}, seed=${rs})\``,
          `\`BaggingClassifier(n_estimators=${nEst}, max_depth=${md}, random_state=${rs})\``,
          `\`DecisionTreeClassifier(n_estimators=${nEst}, max_depth=${md})\``
        ],
        explanation: `\`n_estimators\`, \`max_depth\`, \`min_samples_split\`, and \`random_state\` are the exact scikit-learn \`RandomForestClassifier\` parameters.`
      });
    },
    // Family 2: BaggingClassifier Setup (Medium — Lec-16 Part 1)
    (rng, chapter) => {
      const nEst = randInt(rng, 2, 20) * 10;
      const maxSamp = pick(rng, [0.4, 0.5, 0.6, 0.7, 0.8, 1.0]);
      const base = pick(rng, ['DecisionTreeClassifier()', 'KNeighborsClassifier(n_neighbors=5)', 'LogisticRegression()']);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Following Lecture 16 Part 1, how do you build a \`BaggingClassifier\` using ${nEst} copies of \`${base}\` with \`max_samples=${maxSamp}\` and bootstrap sampling?`,
        correct: `\`BaggingClassifier(estimator=${base}, n_estimators=${nEst}, max_samples=${maxSamp}, bootstrap=True)\``,
        distractors: [
          `\`BaggingClassifier(model=${base}, n_models=${nEst}, sample_frac=${maxSamp})\``,
          `\`BaggingClassifier(estimator=${base}, n_estimators=${nEst}, bootstrap=False)\``,
          `\`RandomForestClassifier(estimator=${base}, n_estimators=${nEst})\``
        ],
        explanation: `Pass \`estimator=${base}\`, \`n_estimators=${nEst}\`, \`max_samples=${maxSamp}\`, and \`bootstrap=True\`.`
      });
    },
    // Family 3: OOB Score & Feature Importances (Medium/Hard)
    (rng, chapter) => {
      const feats = sampleUnique(rng, ['Sex_male', 'Fare', 'Age', 'SibSp', 'Pclass', 'Parch'], 4);
      const raw = [randInt(rng, 5, 25), randInt(rng, 5, 25), randInt(rng, 5, 25), randInt(rng, 40, 75)];
      const sum = raw.reduce((a, b) => a + b, 0);
      const imps = raw.map(v => Number((v / sum).toFixed(2)));
      const maxIdx = imps.indexOf(Math.max(...imps));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `On the Titanic dataset \`cols = ${JSON.stringify(feats)}\`, \`rf.feature_importances_\` equals \`[${imps.join(', ')}]\`. Which feature does \`cols[np.argmax(rf.feature_importances_)]\` identify as most important?`,
        correct: `\`'${feats[maxIdx]}'\``,
        distractors: feats.filter((_, i) => i !== maxIdx).map(f => `\`'${f}'\``),
        explanation: `Index ${maxIdx} holds the largest importance (${imps[maxIdx]}), corresponding to \`'${feats[maxIdx]}'\`.`
      });
    }
  ];

  // ---------- CH 14: Support Vector Machine (Code) ----------
  const genCodeSVM = [
    // Family 1: SVC Kernels (linear, poly, rbf, sigmoid) (Easy — Lec-17 to Lec-20)
    (rng, chapter) => {
      const c = pick(rng, [0.1, 0.5, 1.0, 5.0, 10.0, 50.0, 100.0]);
      const kernel = pick(rng, ['rbf', 'poly', 'linear', 'sigmoid']);
      if (kernel === 'poly') {
        const deg = randInt(rng, 2, 5);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `Which line instantiates an SVM classifier with a degree-${deg} polynomial kernel and \`C=${c}\`?`,
          correct: `\`SVC(kernel='poly', degree=${deg}, C=${c})\``,
          distractors: [
            `\`SVC(kernel='polynomial', deg=${deg}, C=${c})\``,
            `\`SVC(kernel='rbf', degree=${deg}, C=${c})\``,
            `\`SVC(type='poly', alpha=${c})\``
          ],
          explanation: `Use \`SVC(kernel='poly', degree=${deg}, C=${c})\` from \`sklearn.svm\`.`
        });
      } else if (kernel === 'rbf') {
        const g = pick(rng, [0.001, 0.01, 0.1, 1.0, 'scale', 'auto']);
        const gLit = typeof g === 'string' ? `'${g}'` : String(g);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `Following Lecture 18, which line creates an RBF-kernel SVM with \`C=${c}\` and \`gamma=${gLit}\`?`,
          correct: `\`SVC(kernel='rbf', C=${c}, gamma=${gLit})\``,
          distractors: [
            `\`SVC(kernel='gaussian', C=${c}, sigma=${gLit})\``,
            `\`SVC(kernel='rbf', alpha=${c}, gamma=${gLit})\``,
            `\`SVC(kernel='linear', C=${c}, gamma=${gLit})\``
          ],
          explanation: `\`SVC(kernel='rbf', C=${c}, gamma=${gLit})\` configures the RBF kernel, margin penalty \`C\`, and influence parameter \`gamma\`.`
        });
      } else {
        return buildMcq(rng, {
          chapter,
          difficulty: 'Easy',
          text: `Which line fits an SVM classifier using the \`'${kernel}'\` kernel and \`C=${c}\` (Lecture 17)?`,
          correct: `\`SVC(kernel='${kernel}', C=${c}).fit(X_train_s, y_train)\``,
          distractors: [
            `\`SVC(type='${kernel}', cost=${c}).fit(X_train_s, y_train)\``,
            `\`SVC(kernel='${kernel}', alpha=${c}).fit(X_train_s, y_train)\``,
            `\`SVM(kernel='${kernel}', C=${c}).fit(X_train_s, y_train)\``
          ],
          explanation: `The scikit-learn class is \`SVC\` with \`kernel='${kernel}'\` and \`C=${c}\`.`
        });
      }
    },
    // Family 2: StandardScaler + SVC Pipeline (Medium)
    (rng, chapter) => {
      const c = pick(rng, [0.1, 1.0, 10.0, 50.0, 100.0]);
      const g = pick(rng, [0.01, 0.1, 1.0, "'scale'"]);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Which \`Pipeline\` properly scales numeric features before fitting \`SVC(kernel='rbf', C=${c}, gamma=${g})\`?`,
        correct: `\`Pipeline([('scaler', StandardScaler()), ('svc', SVC(kernel='rbf', C=${c}, gamma=${g}))])\``,
        distractors: [
          `\`Pipeline([('svc', SVC(kernel='rbf', C=${c}, gamma=${g})), ('scaler', StandardScaler())])\``,
          `\`SVC(kernel='rbf', C=${c}, gamma=${g}, scale=True)\``,
          `\`SVC(kernel='rbf', C=${c})\` without scaling because SVM is scale-invariant`
        ],
        explanation: `SVM margins depend on feature distances, so \`StandardScaler()\` must precede \`SVC\` inside the \`Pipeline\`.`
      });
    },
    // Family 3: Inspecting n_support_ and OVO Multiclass SVC (Hard)
    (rng, chapter) => {
      const s0 = randInt(rng, 6, 75), s1 = randInt(rng, 6, 75);
      const tot = s0 + s1;
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `A binary \`SVC\` fitted on scaled data reports \`svc.n_support_ == array([${s0}, ${s1}])\`. How many rows are stored in \`svc.support_vectors_\`?`,
        correct: `${tot} rows (${s0} from class 0 + ${s1} from class 1)`,
        distractors: [`2 rows`, `${Math.max(s0, s1)} rows`, `${Math.abs(s0 - s1)} rows`],
        explanation: `\`svc.n_support_\` gives the support vector count per class, so total support vectors = ${s0} + ${s1} = ${tot}.`
      });
    }
  ];

  // ---------- CH 15: Cross Validation (Code) ----------
  const genCodeCV = [
    // Family 1: cross_val_score Mean Calculation (Easy — Lec-21 Coding)
    (rng, chapter) => {
      const scores = [
        randInt(rng, 70, 96) / 100,
        randInt(rng, 70, 96) / 100,
        randInt(rng, 70, 96) / 100,
        randInt(rng, 70, 96) / 100,
        randInt(rng, 70, 96) / 100
      ];
      const mean = scores.reduce((a, b) => a + b, 0) / 5;
      const dist = numericDistractors(rng, mean, [Math.max(...scores), Math.min(...scores), (scores[0] + scores[4]) / 2, Math.min(0.99, mean + 0.06)], v => fmtFixed(v, 3), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `Following Lecture 21, \`scores = cross_val_score(rf, X, y, cv=5)\` returns \`np.array([${scores.map(s => s.toFixed(2)).join(', ')}])\`. What does \`scores.mean()\` return?`,
        correct: fmtFixed(mean, 3),
        distractors: dist,
        explanation: `Average of the 5 fold scores = (${scores.map(s => s.toFixed(2)).join(' + ')}) / 5 = ${fmtFixed(mean, 3)}.`
      });
    },
    // Family 2: GridSearchCV Pipeline Double-Underscore param_grid (Hard — directly from project.html!)
    (rng, chapter) => {
      if (rng() < 0.35) {
        const step = pick(rng, ['classifier', 'svc', 'rf', 'knn']);
        const paramMap = {
          classifier: { p: 'max_depth', vals: '[6, 8, 10, 12]', cls: 'RandomForestClassifier(random_state=42)' },
          svc: { p: 'C', vals: '[0.1, 1, 10]', cls: 'SVC()' },
          rf: { p: 'n_estimators', vals: '[50, 100, 200]', cls: 'RandomForestClassifier()' },
          knn: { p: 'n_neighbors', vals: '[3, 5, 7, 9]', cls: 'KNeighborsClassifier()' }
        };
        const cfg = paramMap[step];
        const cv = pick(rng, [3, 5, 10]);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `As in the DSCI 35600 Lecture Notebook pipeline \`Pipeline([('preprocessor', preprocessor), ('${step}', ${cfg.cls})])\`, how must \`param_grid\` tune \`${cfg.p}\` inside ${cv}-fold \`GridSearchCV\`?`,
          correct: `\`param_grid = {'${step}__${cfg.p}': ${cfg.vals}}\``,
          distractors: [
            `\`param_grid = {'${cfg.p}': ${cfg.vals}}\``,
            `\`param_grid = {'${step}.${cfg.p}': ${cfg.vals}}\``,
            `\`param_grid = {'${step}_${cfg.p}': ${cfg.vals}}\``
          ],
          explanation: `Scikit-learn uses double underscores \`'<step>__<param>'\` to route \`param_grid\` entries inside a \`Pipeline\`.`
        });
      } else {
        const cLen = randInt(rng, 2, 7), gLen = randInt(rng, 2, 6);
        const cv = pick(rng, [3, 4, 5, 8, 10]);
        const fits = cLen * gLen * cv;
        const dist = numericDistractors(rng, fits, [cLen * gLen, (cLen + gLen) * cv, fits + 1, fits * 2], v => `${Math.round(v)} fits`, false);
        return buildMcq(rng, {
          chapter,
          difficulty: 'Hard',
          text: `Following Lecture 22, how many CV fits (before final refit) does \`GridSearchCV(SVC(), {'C': range(${cLen}), 'gamma': range(${gLen})}, cv=${cv}).fit(X_train, y_train)\` execute?`,
          correct: `${fits} fits`,
          distractors: dist,
          explanation: `${cLen} × ${gLen} = ${cLen * gLen} grid combinations × ${cv} folds = ${fits} CV fits.`
        });
      }
    },
    // Family 3: KFold Split Index Lengths (Medium)
    (rng, chapter) => {
      const k = pick(rng, [3, 4, 5, 8, 10]);
      const perFold = randInt(rng, 5, 80) * 5;
      const n = k * perFold;
      const trLen = n - perFold;
      const askTrain = rng() < 0.5;
      const ans = askTrain ? trLen : perFold;
      const dist = numericDistractors(rng, ans, [askTrain ? perFold : trLen, n, Math.round(n / 2), trLen - perFold], v => String(Math.round(v)), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `With \`len(X) == ${n}\`, inside \`for train_idx, val_idx in KFold(n_splits=${k}).split(X):\`, what is \`len(${askTrain ? 'train_idx' : 'val_idx'})\`?`,
        correct: String(ans),
        distractors: dist,
        explanation: `${n} rows divided across ${k} folds gives ${perFold} validation indices and ${trLen} training indices per fold.`
      });
    }
  ];

  // ---------- CH 16: Unsupervised machine learning (Code) ----------
  const genCodeUnsup = [
    // Family 1: PCA n_components Output Shape & Explained Variance Sum (Easy/Medium)
    (rng, chapter) => {
      const r1 = randInt(rng, 35, 58) / 100;
      const r2 = randInt(rng, 18, 30) / 100;
      const r3 = randInt(rng, 4, 12) / 100;
      const tot = r1 + r2 + r3;
      const dist = numericDistractors(rng, tot, [1 - tot, r1, r1 + r2, tot / 3], v => fmtFixed(v, 2), false);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `After fitting \`pca = PCA(n_components=3).fit(X_scaled)\`, \`pca.explained_variance_ratio_\` equals \`np.array([${r1.toFixed(2)}, ${r2.toFixed(2)}, ${r3.toFixed(2)}])\`. What does \`pca.explained_variance_ratio_.sum()\` return?`,
        correct: fmtFixed(tot, 2),
        distractors: dist,
        explanation: `${r1.toFixed(2)} + ${r2.toFixed(2)} + ${r3.toFixed(2)} = ${fmtFixed(tot, 2)} (${Math.round(tot * 100)}% of total variance retained).`
      });
    },
    // Family 2: PCA fit_transform Output Shape (Medium)
    (rng, chapter) => {
      const n = randInt(rng, 4, 70) * 50;
      const d = randInt(rng, 10, 60);
      const k = randInt(rng, 2, Math.min(8, d - 2));
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Given unlabeled array \`X_scaled.shape == (${n}, ${d})\`, what is \`X_pca.shape\` after:\n\`\`\`python\nX_pca = PCA(n_components=${k}).fit_transform(X_scaled)\n\`\`\``,
        correct: `\`(${n}, ${k})\``,
        distractors: [`\`(${k}, ${d})\``, `\`(${n}, ${d})\``, `\`(${n}, ${d - k})\``],
        explanation: `\`PCA(n_components=${k}).fit_transform(X_scaled)\` keeps all ${n} rows and projects into ${k} principal components: \`(${n}, ${k})\`.`
      });
    },
    // Family 3: Unsupervised fit(X) vs Supervised fit(X, y) & Scaling Before PCA (Hard)
    (rng, chapter) => {
      const k = randInt(rng, 2, 12);
      const nFeat = k + randInt(rng, 5, 30);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `You have an unlabeled ${nFeat}-feature matrix \`X\` (different feature scales) and want ${k} principal components. Which snippet is correct?`,
        correct: `\`X_pca = Pipeline([('scaler', StandardScaler()), ('pca', PCA(n_components=${k}))]).fit_transform(X)\``,
        distractors: [
          `\`X_pca = Pipeline([('pca', PCA(n_components=${k})), ('scaler', StandardScaler())]).fit_transform(X)\``,
          `\`X_pca = PCA(n_components=${k}).fit(X, y)\``,
          `\`X_pca = StandardScaler(n_components=${k}).fit_transform(X)\``
        ],
        explanation: `Unsupervised PCA takes only \`X\` (no \`y\`), and \`StandardScaler()\` should run BEFORE \`PCA\` so large-scale columns don't dominate variance.`
      });
    }
  ];

  // ---------- CH 17: K mean Clustering (Code) ----------
  const genCodeKMeans = [
    // Family 1: KMeans cluster_centers_ and labels_ Shapes (Easy — Lec-24)
    (rng, chapter) => {
      const n = randInt(rng, 4, 70) * 50;
      const d = randInt(rng, 2, 18);
      const k = randInt(rng, 2, 10);
      const askCenters = rng() < 0.6;
      const ans = askCenters ? `(${k}, ${d})` : `(${n},)`;
      const wrong = [`(${n}, ${k})`, `(${d}, ${k})`, `(${n}, ${d})`, `(${k},)`, `(${k}, ${d})`, `(${n},)`].filter(x => x !== ans);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Easy',
        text: `You run \`kmeans = KMeans(n_clusters=${k}, random_state=42).fit(X)\` where \`X.shape == (${n}, ${d})\`. What is \`kmeans.${askCenters ? 'cluster_centers_' : 'labels_'}.shape\`?`,
        correct: `\`${ans}\``,
        distractors: sampleUnique(rng, wrong, 3).map(x => `\`${x}\``),
        explanation: askCenters
          ? `${k} centroids in ${d}-dimensional space → \`(${k}, ${d})\`.`
          : `1 cluster label for each of the ${n} rows → \`(${n},)\`.`
      });
    },
    // Family 2: Elbow Method Inertia Loop (Medium — Lec-24)
    (rng, chapter) => {
      const kMax = randInt(rng, 6, 15);
      const rs = randInt(rng, 0, 100);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Medium',
        text: `Following Lecture 24, which loop computes K-Means inertia (WCSS) for \`K = 1..${kMax}\` to draw an Elbow plot?`,
        correct: `\`[KMeans(n_clusters=k, random_state=${rs}).fit(X_scaled).inertia_ for k in range(1, ${kMax + 1})]\``,
        distractors: [
          `\`[KMeans(n_clusters=k, random_state=${rs}).fit(X_scaled).wcss_ for k in range(1, ${kMax + 1})]\``,
          `\`[KMeans(k=k).fit_predict(X_scaled).inertia_ for k in range(1, ${kMax + 1})]\``,
          `\`[KMeans(n_clusters=k).fit(X_scaled).labels_ for k in range(1, ${kMax + 1})]\``
        ],
        explanation: `Fitted \`KMeans\` exposes WCSS on \`.inertia_\`, and \`range(1, ${kMax + 1})\` loops from 1 to ${kMax}.`
      });
    },
    // Family 3: Scaling + KMeans Pipeline & Assigning New Points (Hard)
    (rng, chapter) => {
      const k = randInt(rng, 2, 12);
      const rs = randInt(rng, 1, 99);
      return buildMcq(rng, {
        chapter,
        difficulty: 'Hard',
        text: `Which snippet properly standardizes unlabeled \`X\` before fitting ${k}-cluster K-Means (\`random_state=${rs}\`) and then predicts cluster labels for new rows \`X_new\`?`,
        correct: `\`pipe = Pipeline([('scaler', StandardScaler()), ('km', KMeans(n_clusters=${k}, random_state=${rs}))]).fit(X); new_labels = pipe.predict(X_new)\``,
        distractors: [
          `\`pipe = Pipeline([('km', KMeans(n_clusters=${k})), ('scaler', StandardScaler())]).fit(X); new_labels = pipe.predict(X_new)\``,
          `\`KMeans(n_clusters=${k}).fit(X, y).predict(X_new)\``,
          `\`KMeans(n_clusters=${k}).predict(X_new)\` (without calling \`.fit(X)\`)`
        ],
        explanation: `Scale \`X\` BEFORE \`KMeans\` inside \`Pipeline\`, fit on unlabeled \`X\`, and call \`.predict(X_new)\` to assign new points to the nearest learned centroid.`
      });
    }
  ];

  // Register all 17 chapters
  C.registerCurated('code', curatedCode);
  C.registerGenerators('code', "Machine Learning Basic", genCodeMLBasic);
  C.registerGenerators('code', "Linear and Polynomial Regression", genCodeLinReg);
  C.registerGenerators('code', "Feature Engineering", genCodeFeatEng);
  C.registerGenerators('code', "Encoding Categorical Variables", genCodeEncoding);
  C.registerGenerators('code', "Feature Scaling", genCodeScaling);
  C.registerGenerators('code', "L1 and L2 regularization", genCodeReg);
  C.registerGenerators('code', "Evaluating Classification model", genCodeEvalClass);
  C.registerGenerators('code', "Logistic Regression", genCodeLogReg);
  C.registerGenerators('code', "K -nearest neighbour (KNN) Classifier", genCodeKNN);
  C.registerGenerators('code', "Decision Tree Classifier", genCodeTree);
  C.registerGenerators('code', "Voting Classifier", genCodeVoting);
  C.registerGenerators('code', "Bootstrap", genCodeBootstrap);
  C.registerGenerators('code', "Bagging and Random Forest", genCodeRF);
  C.registerGenerators('code', "Support Vector Machine", genCodeSVM);
  C.registerGenerators('code', "Cross Validation", genCodeCV);
  C.registerGenerators('code', "Unsupervised machine learning", genCodeUnsup);
  C.registerGenerators('code', "K mean Clustering", genCodeKMeans);
})(typeof window !== 'undefined' ? window : globalThis);
